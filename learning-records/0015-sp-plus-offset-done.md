# SP plus an offset and the flag instructions work

The user wrote `sp_plus_e8`, ADD SP,e8, LD HL,SP+e8, CPL, SCF and CCF. All 68 tests pass in their own folder and 235 opcodes work.

**Evidence:** they said they didn't understand how to write `sp_plus_e8` and first copied the 16-bit flag code from `alu_add16`. Broken into four steps (keep the plain byte, take SP's low byte, 8-bit flags, return the sum), they wrote each step correctly, including widening to `u16` for C without being told the type. CPL, SCF and CCF were right first time, and they saved the test file before starting this time.

**Implications:** when a helper combines several new ideas, splitting it into small numbered steps works well. Widening for carries now looks solid. Next are the rotates of A (RLCA, RRCA, RLA, RRA), a short lesson leading into the CB prefix.
