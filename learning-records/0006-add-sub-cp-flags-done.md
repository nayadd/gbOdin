# ADD, SUB, CP and the flags

The user wrote alu_add, alu_cp and alu_sub plus their step cases; 100 opcodes now work. All 24 tests pass on a scratch copy that includes the Lesson 5 tests. alu_test.odin had not been saved to code/ at that point, so their own run covers only 18.

**Evidence:** Z, N and C were right first time, and alu_sub reused alu_cp in the right order. Half-carry took several tries: first computed from the whole sum, then compared with 0x1E (a number from a teacher aside, not the limit), then with the comparison reversed in alu_cp. Each fix followed a specific hint, so independent recall of H is unproven.

**Implications:** re-test half-carry without hints in Lesson 6 (ADC/SBC, where the carry joins the nibble sum) and again with INC/DEC. Check early that the lesson's test file is in code/, since the user tends to rely on "check it" instead of running the new tests. Avoid quoting extra hex constants next to the one that matters.

Update: alu_test.odin is now in code/, and the user's own run passes all 24 tests.
