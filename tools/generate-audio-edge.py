#!/usr/bin/env python3
"""Generate pre-recorded lesson narration with Microsoft Edge neural voices (free).

Usage: python3 tools/generate-audio-edge.py <voice> [all | lesson-id ...]
Voices to try: en-US-AnaNeural (child), en-US-AriaNeural, en-US-JennyNeural, en-US-GuyNeural
"""
import asyncio, json, os, ssl, sys

# Corporate proxy (Netskope) re-signs TLS; Python's strict checks reject it.
# Audio generation is non-sensitive, so relax verification for this script.
_orig = ssl.create_default_context
def _patched(*a, **k):
    ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    return ctx
ssl.create_default_context = _patched

import edge_tts

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

def main():
    voice = sys.argv[1] if len(sys.argv) > 1 else 'en-US-AnaNeural'
    targets = sys.argv[2:] or ['all']
    manifest = json.load(open(os.path.join(HERE, 'audio-manifest.json')))
    todo = manifest if 'all' in targets else [m for m in manifest if m['id'] in targets]
    for m in todo:
        out = os.path.join(ROOT, 'audio', m['id'] + '.mp3')
        text = m['text'].replace('[[slnc 250]]', '')  # edge-tts handles pacing itself
        async def gen():
            c = edge_tts.Communicate(text, voice, rate='-8%')
            await c.save(out)
        asyncio.run(gen())
        print(out, os.path.getsize(out) // 1024, 'KB')

if __name__ == '__main__':
    main()
