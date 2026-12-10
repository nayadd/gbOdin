# ADD HL,r16 and the SP loads work

The user wrote `alu_add16`, ADD HL,r16, LD SP,HL and LD [a16],SP. All 65 tests pass in their own folder and 230 opcodes work.

**Evidence:** before the lesson they guessed H watches the low 8 bits; after the hex-digit explanation they chose `0xFFF` correctly and kept Z unchanged first time. They summed in `u16`, so C could never be set, and fixed it with `u32` once reminded of `sum16` in `alu_add`. Other slips: `u32(get_hl)` without calling it, `source` instead of `index16` for an r16 field, and `get_r16(cpu, index16)` for opcode 08, which has no r16 field. Again forgot to save the test file into `code/`, twice.

**Implications:** "which field does this opcode have?" is still not automatic: before using `source`, `dest` or `index16`, ask them to write the bits. Widening for carries needs one more practice, and SP+e8 next lesson offers it. Remind them to save the test file at the start of each task.
