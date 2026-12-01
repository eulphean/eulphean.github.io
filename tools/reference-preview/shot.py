"""Decode the newest saved CDP screenshot response into an image.

python3 tools/reference-preview/shot.py NAME  ->  /tmp/shots/NAME.jpg
"""
import base64
import glob
import json
import os
import sys

files = sorted(glob.glob(os.path.expanduser("~/.cursor/browser-logs/cdp-response-Page.captureScreenshot-*.json")), key=os.path.getmtime)
data = json.load(open(files[-1]))
payload = data.get("data") or data.get("result", {}).get("data")
os.makedirs("/tmp/shots", exist_ok=True)
out = f"/tmp/shots/{sys.argv[1]}.jpg"
open(out, "wb").write(base64.b64decode(payload))
print(out)
