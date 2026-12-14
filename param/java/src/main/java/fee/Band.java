package fee;

/** Fake band fee in integer cents. Seeded bug: the third band (2001-5000 g) gives 1300 instead of 1350. */
public final class Band {
    private Band() {}

    public static int feeCents(int grams) {
        if (grams <= 0) throw new IllegalArgumentException("grams must be positive");
        if (grams <= 1000) return 450;
        if (grams <= 2000) return 900;
        if (grams <= 5000) return 1300;
        return 2000;
    }
}
