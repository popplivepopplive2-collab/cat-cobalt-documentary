import argparse, asyncio, json, edge_tts

async def synth(script_path, out_mp3, out_json, voice="en-US-AndrewMultilingualNeural", rate="-3%"):
    text = open(script_path, "r", encoding="utf-8").read().strip()
    voices = [voice, "en-US-GuyNeural", "en-GB-RyanNeural"]
    for v in voices:
        try:
            comm = edge_tts.Communicate(text, voice=v, rate=rate, boundary="WordBoundary")
            words = []
            with open(out_mp3, "wb") as f:
                async for c in comm.stream():
                    if c["type"] == "audio":
                        f.write(c["data"])
                    elif c["type"] == "WordBoundary":
                        words.append({
                            "word": c["text"],
                            "start": round(c["offset"] / 1e7, 3),
                            "dur": round(c["duration"] / 1e7, 3),
                        })
            if words:
                with open(out_json, "w", encoding="utf-8") as f:
                    json.dump(words, f, indent=2)
                end_t = words[-1]["start"] + words[-1]["dur"]
                print(f"OK ({v}) | Words: {len(words)} | Duration: {end_t:.2f}s")
                return
        except Exception as e:
            print(f"Voice {v} failed: {e}")
    raise RuntimeError("All neural TTS voices failed.")

if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--script", required=True)
    p.add_argument("--out-mp3", required=True)
    p.add_argument("--out-json", required=True)
    p.add_argument("--voice", default="en-US-AndrewMultilingualNeural")
    p.add_argument("--rate", default="-3%")
    a = p.parse_args()
    asyncio.run(synth(a.script, a.out_mp3, a.out_json, a.voice, a.rate))
