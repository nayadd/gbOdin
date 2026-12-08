# Fetch-decode-execute loop working

The user wrote Cpu, fetch8/fetch16 and step with six opcodes (00, 06, 3E, 21, 31, C3); all 12 tests pass. They worked in small steps, asking for a check after each one.

**Evidence:** slips along the way were PC advancing by 1 in fetch16, saving PC after the fetch instead of before, and 0x31 writing PC instead of SP. They fixed each one after a hint.

**Implications:** when PC moves is the idea to keep revisiting (relative jumps, CALL/RET return addresses). Ready for decoding by bit patterns (the 40-7F block). Flags have not been used by any instruction yet.
