"""Render the three original Turing sonic-logo studies with Python's standard library."""
from math import cos, exp, log10, pi, sin, sqrt, tau
from pathlib import Path
from struct import pack
import wave

RATE = 48000
LENGTH = 72000
OUT = Path(__file__).parent
# MIDI pitches, attack times in seconds, and relative velocity.
STUDIES = {
    '01-aja': ((74, 69, 76, 78), (0, .165, .325, .735), (1, .73, .89, 1.06)),
    '02-travesura': ((72, 79, 76, 84), (0, .205, .315, .685), (.92, .89, .74, 1)),
    '03-amanecer': ((65, 72, 74, 81), (0, .19, .405, .81), (.88, .75, .82, 1)),
}


def tone(t, f, style, final):
    # Short pitch settling at the strike, followed by a stable fundamental.
    phase = tau * f * (t + .00014 * (1 - exp(-t / .009)))
    attack = 1 - exp(-t / (.009 if style == 3 else .002))
    sustain = (1.55 if final else 1)
    wood = (sin(phase) * exp(-t / (.104 * sustain))
            + .25 * sin(4.012 * phase) * exp(-t / .026)
            + .08 * sin(7.93 * phase) * exp(-t / .012))
    warm = (.68 * sin(phase) + .32 * sin(phase * 1.002)
            + .21 * sin(2 * phase) + .05 * sin(3 * phase))
    warm *= exp(-t / (.155 * sustain))
    if style == 1:
        sound = .73 * wood + .33 * warm
    elif style == 2:
        # A round, springy pluck. Modulation falls away before the note rings out.
        pluck = sin(phase + 1.15 * sin(2 * phase) * exp(-t / .03))
        sound = .37 * wood + .69 * pluck * exp(-t / (.085 * sustain))
    else:
        sound = .18 * wood + .82 * warm + .12 * sin(phase * .5) * exp(-t / .22)
    if final:
        # Delayed upper partials make the fourth note glint without a fifth attack.
        glint = (1 - exp(-t / .052)) * exp(-t / .205)
        sound += glint * (.23 * sin(2 * phase) + .12 * sin(3.003 * phase))
    return sound * attack


def render(style, pitches, starts, velocities):
    dry = [0.] * LENGTH
    for n, (pitch, start, velocity) in enumerate(zip(pitches, starts, velocities)):
        f = 440 * 2 ** ((pitch - 69) / 12)
        offset = round(start * RATE)
        for i in range(offset, LENGTH):
            dry[i] += velocity * tone((i - offset) / RATE, f, style, n == 3)
    result = dry.copy()
    for delay, gain in ((.021, .083), (.037, .056), (.064, .041), (.096, .029), (.142, .018)):
        lag = round(RATE * delay)
        for i in range(lag, LENGTH):
            result[i] += dry[i - lag] * gain
    for i in range(7200):
        result[-1-i] *= .5 - .5 * cos(pi * i / 7200)
    return result


def filter_stage(samples, b, a):
    x1 = x2 = y1 = y2 = 0.
    for x in samples:
        y = b[0]*x + b[1]*x1 + b[2]*x2 - a[0]*y1 - a[1]*y2
        yield y
        x1, x2, y1, y2 = x, x1, y, y1


def level(samples):
    # K-weighted energy over the whole clip, not gated programme loudness.
    shelf = filter_stage(samples, (1.53512486, -2.69169619, 1.19839281),
                         (-1.69065929, .73248077))
    weighted = filter_stage(shelf, (1, -2, 1), (-1.99004745, .99007225))
    return 10 * log10(sum(x*x for x in weighted) / len(samples))


def write(name, samples):
    with wave.open(str(OUT / (name + '.wav')), 'wb') as output:
        output.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
        output.writeframes(pack('<%dh' % len(samples), *samples))


if __name__ == '__main__':
    clips = [render(i, *study) for i, study in enumerate(STUDIES.values(), 1)]
    matched = [[x / gain for x in clip] for clip in clips
               for gain in [10 ** (level(clip) / 20)]]
    scale = 10 ** (-2 / 20) / max(max(map(abs, clip)) for clip in matched)
    comparison = []
    for name, clip in zip(STUDIES, matched):
        samples = [round(x * scale * 32767) for x in clip]
        write(name, samples)
        if comparison:
            comparison.extend([0] * (RATE * 3 // 4))
        comparison.extend(samples)
    write('comparacion', comparison)
