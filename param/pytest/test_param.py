"""P5 case 2, pytest parametrize. Several instances per criterion ID."""
import pytest

from band import band_fee_cents

BANDS = [(500, 450), (1500, 900), (2500, 1350)]  # the 2500 g instance fails (seeded bug)


# AC1: the criterion ID is in each parameter id.
@pytest.mark.parametrize("grams,cents", BANDS, ids=[f"PC-PY-2.AC1-{g}g" for g, _ in BANDS])
def test_band_fee(grams, cents):
    assert band_fee_cents(grams) == cents


# AC2: every instance passes; the ID is recorded as a property on each instance.
@pytest.mark.parametrize("bad", [0, -1, 1.5])
def test_bad_weight_refused(bad, record_property):
    record_property("criterion", "PC-PY-2.AC2")
    with pytest.raises(ValueError):
        band_fee_cents(bad)


# AC3: the same id for every instance; one instance fails.
@pytest.mark.parametrize("grams,cents", BANDS, ids=["PC-PY-2.AC3"] * len(BANDS))
def test_band_fee_same_id(grams, cents):
    assert band_fee_cents(grams) == cents
