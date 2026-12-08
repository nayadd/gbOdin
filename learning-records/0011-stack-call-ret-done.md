# The stack, CALL and RET work

The user wrote `push16`, `pop16`, PUSH and POP for all four pairs, `CALL a16` and `RET`. All 54 tests pass in their own folder and 199 opcodes work.

**Evidence:** `pop16` was right first time, and so were D5/E5/F5 once C5 worked. They needed corrections on the stack's direction (`sp += 2` in push), PUSH cycles (8 instead of 16), pop cases copied from the pushes, SP used where PC was needed in both CALL and RET, and `fetch16` in RET where the value is on the stack. Each was fixed after a hint, some only after a second one.

**Implications:** PC versus SP and "where does the value come from: register, program or stack?" are not yet automatic. Quiz both at the start of Lesson 11. Conditional CALL and RET are good practice, since CALL cc must fetch its address even when not taken and RET cc has nothing to fetch. Tracing a failing test with actual addresses worked well.
