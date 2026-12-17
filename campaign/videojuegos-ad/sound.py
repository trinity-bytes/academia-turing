"""Mix music and effects and embed the result in the local 12-second preview."""
from array import array
import base64
import sys
from math import exp, pi, sin, tau
from pathlib import Path
from random import Random
from struct import pack
import wave

ROOT = Path(__file__).resolve().parent
RATE = 48000
rng = Random(2027)
track = [0.] * (12 * RATE)


def add(start, duration, sample):
    offset, size = round(start * RATE), round(duration * RATE)
    for i in range(size):
        fade = min(1., (size - i - 1) / 480)
        track[offset+i] += fade * sample(i / RATE)


def ping(start, pitch, level, decay=.068):
    f = 440 * 2 ** ((pitch - 69) / 12)

    def note(t):
        phase = tau * f * (t - .0013 * (1 - exp(-t / .01)))
        ring = sin(phase) + .19 * sin(2 * phase) + .09 * sin(3 * phase)
        return level * (1 - exp(-t / .002)) * exp(-t / decay) * ring

    add(start, 5 * decay, note)


def key(start):
    freq = rng.uniform(370, 540)
    gain = rng.uniform(.11, .17)

    def tap(t):
        body = sin(tau * freq * t) + .44 * sin(tau * 2.66 * freq * t)
        click = rng.uniform(-1, 1) * exp(-t / .004)
        return gain * (1 - exp(-t / .0006)) * (body * exp(-t / .012) + click)

    add(start, .064, tap)
    add(start + .048, .035, lambda t: .32 * tap(t * 1.27))


def sweep(center):
    low = high = 0.

    def air(t):
        nonlocal low, high
        u = t / .48
        low += (.035 + .17*u) * (rng.uniform(-1, 1) - low)
        high += .03 * (low - high)
        return .48 * sin(pi*u)**3 * (low - high)

    add(center - .24, .48, air)


# Lives, scene wipes and alternating paw contacts from the approved SVG.
for i, pitch in enumerate((74, 78, 81)):
    ping(.2 + i * .24, pitch, .26)
for cut in (3, 9):
    sweep(cut)
for percent in (10, 13, 17, 20, 24, 27, 31, 35, 40):
    key(3.26 + 5.6 * percent / 100)

# Extra life and the two tiny sparkles at the paw lift.
for i, pitch in enumerate((69, 74, 78, 81)):
    ping(5.82 + i * .082, pitch, .29, .115)
ping(7.14, 86, .135, .10)
ping(7.23, 90, .105, .12)

with wave.open(str(ROOT.parent / 'firma-sonora' / '01-aja.wav')) as logo:
    assert logo.getparams()[:4] == (1, 2, RATE, 72000)
    signature = logo.readframes(72000)

samples = [round(v * 32767) for v in track[:round(10.5 * RATE)]]
assert max(map(abs, samples)) < .8 * 32767
with wave.open(str(ROOT / 'audio.wav'), 'wb') as out:
    out.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
    out.writeframes(pack(f'<{len(samples)}h', *samples) + signature)

# Keep the effects stem intact. Center it over the stereo intro.
with wave.open(str(ROOT.parent / 'Pixel Discovery_Audio.wav')) as music:
    assert music.getparams()[:3] == (2, 2, RATE)
    mix = array('h', music.readframes(len(samples)))
    assert len(mix) == 2 * len(samples)
if sys.byteorder == 'big':
    mix.byteswap()

for i, effect in enumerate(samples):
    t = i / RATE
    gain = .65 * min(1., t / .015, (10.5 - t) / 1.2)
    # Give the lives, typing and reward notes space without abrupt level changes.
    for start, end in ((.2, .9), (3.82, 5.5), (5.82, 6.5), (7.14, 7.5)):
        gain *= .6 + .4 * min(1., max(0., (start - t) / .1, (t - end) / .22))
    for channel in (2*i, 2*i+1):
        mix[channel] = effect + round(gain * mix[channel])

if sys.byteorder == 'big':
    mix.byteswap()
closing = b''.join(signature[i:i+2] * 2 for i in range(0, len(signature), 2))
preview = ROOT / 'prueba-musica.wav'
with wave.open(str(preview), 'wb') as out:
    out.setparams((2, 2, RATE, 0, 'NONE', 'not compressed'))
    out.writeframes(mix.tobytes() + closing)

page = ROOT / 'index.html'
source = page.read_text()
prefix = 'src="data:audio/wav;base64,'
before, rest = source.split(prefix)
encoded = base64.b64encode(preview.read_bytes()).decode()
page.write_text(before + prefix + encoded + rest[rest.index('"'):])
