# Registers modelled in Odin

The user wrote code/cpu.odin with no help: register pairs via shifts and masks, the AF low-nibble mask, and flags as an enum whose values are bit masks, cleared with `&~=`. All 3 tests pass. Bitwise work in Odin is solid, so move on to the memory bus and fetch-decode-execute. They skipped the bit_field bonus; maybe revisit it when doing PPU/IO registers.

Update: did the bit_field bonus. Flags is now a bit_field u8 with `_` padding, and they correctly kept the 0xF0 mask in set_af. They know transmute copies raw bits, so the padding field doesn't enforce zeros. They can be taught bit_field-based IO registers directly.
