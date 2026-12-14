package fee;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

/** P5 case 2, JUnit 5 @ParameterizedTest. Several instances per criterion ID. */
class ParamTest {

    // AC1: the ID and the parameters are in the invocation name pattern. The 2500 g instance fails.
    @ParameterizedTest(name = "PC-JAVA-2.AC1 a {0} g parcel costs {1} cents")
    @CsvSource({"500, 450", "1500, 900", "2500, 1350"})
    void bandFee(int grams, int cents) {
        assertEquals(cents, Band.feeCents(grams));
    }

    // AC2: the ID only in @DisplayName, default invocation names. Every instance passes.
    @DisplayName("PC-JAVA-2.AC2 a weight that is not positive is refused")
    @ParameterizedTest
    @ValueSource(ints = {0, -1, -500})
    void badWeight(int grams) {
        assertThrows(IllegalArgumentException.class, () -> Band.feeCents(grams));
    }

    // AC3: @DisplayName holds the ID and the pattern repeats it per instance. The 2500 g instance fails.
    @DisplayName("PC-JAVA-2.AC3 band fee matches the price list")
    @ParameterizedTest(name = "{displayName} [{index}] {arguments}")
    @CsvSource({"500, 450", "1500, 900", "2500, 1350"})
    void bandFeeDisplayName(int grams, int cents) {
        assertEquals(cents, Band.feeCents(grams));
    }
}
