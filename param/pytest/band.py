"""Fake band fee in integer cents. Seeded bug: the third band (2001-5000 g) gives 1300 instead of 1350."""


def band_fee_cents(grams):
    if not isinstance(grams, int) or isinstance(grams, bool) or grams <= 0:
        raise ValueError("grams must be a positive integer")
    if grams <= 1000:
        return 450
    if grams <= 2000:
        return 900
    if grams <= 5000:
        return 1300
    return 2000
