package gb

Bus :: struct{
    rom: []u8,
    vram: [0x2000]u8, //8kb
    eram: [0x2000]u8, //8kb
    wram: [0x2000]u8, //8kb
    oam: [0xA0]u8, //160b
    io: [0x80]u8, //128b 
    hram: [0x7F]u8, //127b
    ie: u8, //1b
}

bus_read :: proc(b: ^Bus, addr: u16) -> u8 {
    switch addr{
        case 0x0000..=0x7FFF: if int(addr) < len(b.rom) do return b.rom[addr]
        case 0x8000..=0x9FFF: return b.vram[addr - 0x8000]
        case 0xA000..=0xBFFF: return b.eram[addr - 0xA000]
        case 0xC000..=0xDFFF: return b.wram[addr - 0xC000]
        case 0xE000..=0xFDFF: return b.wram[addr - 0xE000] 
        case 0xFE00..=0xFE9F: return b.oam[addr - 0xFE00]
        case 0xFF00..=0xFF7F: return b.io[addr - 0xFF00]
        case 0xFF80..=0xFFFE: return b.hram[addr - 0xFF80]
        case 0xFFFF: return b.ie
        
    }

    return 0xFF
}

bus_write :: proc(b: ^Bus, addr: u16, v:u8) {
    switch addr{
        case 0x0000..=0x7FFF: // MBC bank switching goes here
        case 0x8000..=0x9FFF: b.vram[addr - 0x8000] = v
        case 0xA000..=0xBFFF: b.eram[addr - 0xA000] = v
        case 0xC000..=0xDFFF: b.wram[addr - 0xC000] = v
        case 0xE000..=0xFDFF: b.wram[addr - 0xE000] = v 
        case 0xFE00..=0xFE9F: b.oam[addr - 0xFE00] = v
        case 0xFF00..=0xFF7F: b.io[addr - 0xFF00] = v
        case 0xFF80..=0xFFFE: b.hram[addr - 0xFF80] = v
        case 0xFFFF: b.ie = v
        
    }
}

bus_read16 :: proc(b: ^Bus, addr: u16) -> u16 {
    lo := bus_read(b, addr)
    hi := bus_read(b, addr +1)

    return u16(hi) << 8 | u16(lo)
}

bus_write16 :: proc(b: ^Bus, addr: u16, v:u16) {
    bus_write(b, addr, u8(v))
    bus_write(b, addr+1, u8(v >> 8))
}
