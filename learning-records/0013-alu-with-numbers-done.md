# ALU with n8 and JP HL work

The user wrote the eight ALU-with-n8 opcodes and JP HL. All 62 tests pass in their own folder and 224 opcodes work.

**Evidence:** before the lesson they worked out unprompted that `ADD A, n8` reuses `alu_add` with a fetch, needing only the reminder that it is `fetch8`, not `fetch16`. All eight cases and JP HL were right first time; the only snag was forgetting to save the test file into `code/`.

**Implications:** reusing a pattern with a different operand source is now easy for them. The next lesson (16-bit arithmetic: ADD HL,r16, SP+e8) brings new flag rules (H and C from bits 11 and 15), so give a flag drill or worked example before the code.
