/** Patch artwork on a 200 × 200 grid. Each region is one embroidered fill. */
const red = '#c8202f';
const navy = '#17305c';
const yellow = '#ffc629';
const sky = '#7cc4e8';
const white = '#ffffff';
const green = '#2f7d4f';
const pine = '#1c5640';
const orange = '#ee6a2c';

export interface PatchArt {
    /** Outline of the patch. */
    shape: string;
    base: string;
    border: string;
    /** Thread angle: `a` rises gently, `b` falls gently, `c` falls steeply. */
    regions: { d: string; fill: string; thread: 'a' | 'b' | 'c' }[];
    texts: { text: string; x: number; y: number; size: number; fill: string }[];
}

const round = 'M100 8a92 92 0 1 1 0 184a92 92 0 1 1 0-184Z';
const crown =
    'M8 78Q8 66 20 68Q66 76 91 19Q100 2 109 19Q134 76 180 68Q192 66 192 78V178Q192 190 180 190H20Q8 190 8 178Z';

export const patches: Record<string, PatchArt> = {
    gta: {
        shape: round,
        base: sky,
        border: yellow,
        regions: [
            { d: 'M140 34a20 20 0 1 1 0 40a20 20 0 1 1 0-40Z', fill: yellow, thread: 'c' },
            { d: 'M0 122Q30 92 58 104T110 112L200 104V200H0Z', fill: green, thread: 'b' },
            {
                d: 'M34 134Q66 112 78 70Q84 60 92 60H98Q106 60 111 70Q126 112 166 134Z',
                fill: pine,
                thread: 'a',
            },
            { d: 'M93 60V34H97V60Z', fill: white, thread: 'c' },
            { d: 'M0 128H200V200H0Z', fill: navy, thread: 'c' },
        ],
        texts: [
            { text: '80', x: 100, y: 165, size: 42, fill: white },
            { text: 'KM', x: 100, y: 178, size: 10, fill: yellow },
        ],
    },
    utpma: {
        shape: 'M28 24Q62 27 90 12Q100 6 110 12Q138 27 172 24Q186 22 186 36V104Q184 158 112 189Q100 194 88 189Q16 158 14 104V36Q14 22 28 24Z',
        base: navy,
        border: sky,
        regions: [
            { d: 'M148 34a18 18 0 1 0 12 31a22 22 0 0 1-12-31Z', fill: yellow, thread: 'c' },
            { d: 'M42 46l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z', fill: white, thread: 'c' },
            { d: 'M88 32l2 5 5 1-4 4 1 5-4-2-4 2 1-5-4-4 5-1Z', fill: white, thread: 'c' },
            { d: 'M0 120L46 84L74 104L132 82L200 122V200H0Z', fill: green, thread: 'b' },
            { d: 'M44 124L98 58L108 80L116 124Z', fill: '#58a86a', thread: 'a' },
            { d: 'M98 58L158 124H116L108 80Z', fill: pine, thread: 'b' },
            { d: 'M0 116H200V200H0Z', fill: red, thread: 'c' },
        ],
        texts: [
            { text: '114', x: 100, y: 156, size: 42, fill: white },
            { text: 'KM', x: 100, y: 172, size: 11, fill: yellow },
        ],
    },
    vda: {
        shape: 'M88 13Q100 6 112 13L172 47Q184 54 184 68V132Q184 146 172 153L112 187Q100 194 88 187L28 153Q16 146 16 132V68Q16 54 28 47Z',
        base: orange,
        border: navy,
        regions: [
            { d: 'M100 28a26 26 0 1 1 0 52a26 26 0 1 1 0-52Z', fill: yellow, thread: 'c' },
            { d: 'M0 116L38 72L62 96L98 52L132 92L158 68L200 116V200H0Z', fill: navy, thread: 'a' },
            { d: 'M98 52L116 73L106 80L98 72L90 82L79 75Z', fill: white, thread: 'b' },
            { d: 'M158 68L173 85L160 82L148 88L144 81Z', fill: white, thread: 'b' },
            { d: 'M38 72L51 85L40 84L30 90L25 87Z', fill: white, thread: 'b' },
            { d: 'M0 112Q50 100 100 112T200 110V200H0Z', fill: red, thread: 'b' },
            { d: 'M56 114Q100 104 144 114Q100 126 56 114Z', fill: sky, thread: 'c' },
        ],
        texts: [
            { text: '163', x: 100, y: 159, size: 42, fill: white },
            { text: 'KM', x: 100, y: 174, size: 11, fill: yellow },
        ],
    },
    tahoe: {
        shape: crown,
        base: sky,
        border: white,
        regions: [
            { d: 'M0 104L44 74L74 92L104 62L150 92L200 72V140H0Z', fill: '#5b7fb0', thread: 'a' },
            { d: 'M0 108H200V146H0Z', fill: '#2676b8', thread: 'c' },
            { d: 'M40 148L58 74L76 148Z', fill: pine, thread: 'a' },
            { d: 'M18 148L32 98L46 148Z', fill: green, thread: 'b' },
            { d: 'M136 148L154 86L172 148Z', fill: pine, thread: 'b' },
            { d: 'M0 144H200V200H0Z', fill: navy, thread: 'c' },
        ],
        texts: [
            { text: 'TAHOE', x: 100, y: 160, size: 16, fill: sky },
            { text: '200', x: 100, y: 177, size: 18, fill: white },
        ],
    },
    bigfoot: {
        shape: crown,
        base: pine,
        border: yellow,
        regions: [
            { d: 'M0 146L60 92L84 100H116L140 92L200 146Z', fill: green, thread: 'a' },
            {
                d: 'M84 138Q74 116 80 98Q74 78 88 70Q108 62 120 74Q128 86 120 104Q116 118 118 134Q112 148 100 147Q88 147 84 138Z',
                fill: yellow,
                thread: 'b',
            },
            { d: 'M86 50a9 10 0 1 1 0 20a9 10 0 1 1 0-20Z', fill: yellow, thread: 'a' },
            { d: 'M103 48a6 7 0 1 1 0 14a6 7 0 1 1 0-14Z', fill: yellow, thread: 'a' },
            { d: 'M115 52a5 6 0 1 1 0 12a5 6 0 1 1 0-12Z', fill: yellow, thread: 'a' },
            { d: 'M125 59a4.500 5 0 1 1 0 10a4.500 5 0 1 1 0-10Z', fill: yellow, thread: 'a' },
            { d: 'M0 146H200V200H0Z', fill: navy, thread: 'c' },
        ],
        texts: [
            { text: 'BIGFOOT', x: 100, y: 161, size: 15, fill: yellow },
            { text: '200', x: 100, y: 177.5, size: 17, fill: white },
        ],
    },
    moab: {
        shape: crown,
        base: yellow,
        border: orange,
        regions: [
            { d: 'M100 38a18 18 0 1 1 0 36a18 18 0 1 1 0-36Z', fill: white, thread: 'c' },
            { d: 'M0 126L30 112H64L78 124H200V150H0Z', fill: orange, thread: 'b' },
            {
                d: 'M50 148L58 96Q66 62 104 62Q144 64 148 102L156 148H126L122 108Q118 88 102 88Q86 88 84 108L82 148Z',
                fill: red,
                thread: 'a',
            },
            { d: 'M0 144H200V200H0Z', fill: navy, thread: 'c' },
        ],
        texts: [
            { text: 'MOAB', x: 100, y: 160, size: 16, fill: yellow },
            { text: '240', x: 100, y: 177, size: 18, fill: white },
        ],
    },
    tor: {
        shape: 'M100 8Q108 8 113 17L193 170Q198 190 178 190H22Q2 190 7 170L87 17Q92 8 100 8Z',
        base: yellow,
        border: red,
        regions: [
            { d: 'M0 150L52 88L78 112L102 50L130 106L150 88L200 150Z', fill: navy, thread: 'a' },
            { d: 'M102 50L117 81L106 78L99 88L90 81Z', fill: white, thread: 'b' },
            { d: 'M52 88L65 100L54 100L46 108L41 102Z', fill: white, thread: 'b' },
            { d: 'M150 88L163 104L152 101L144 107L139 98Z', fill: white, thread: 'b' },
            { d: 'M0 140H200V200H0Z', fill: red, thread: 'c' },
        ],
        texts: [
            { text: 'TOR', x: 100, y: 135, size: 20, fill: yellow },
            { text: '330', x: 100, y: 175, size: 36, fill: white },
        ],
    },
    swisspeaks: {
        shape: 'M30 12H170Q188 12 188 30V170Q188 188 170 188H30Q12 188 12 170V30Q12 12 30 12Z',
        base: red,
        border: white,
        regions: [
            { d: 'M0 132L44 80L66 104L100 36L134 100L156 76L200 132Z', fill: white, thread: 'a' },
            { d: 'M100 36L134 100L156 76L200 132H116L108 92Z', fill: '#b9d9ea', thread: 'b' },
            { d: 'M0 122Q50 114 100 122T200 122V200H0Z', fill: '#2676b8', thread: 'c' },
        ],
        texts: [
            { text: 'SWISS PEAKS', x: 100, y: 144, size: 16, fill: white },
            { text: '380', x: 100, y: 176, size: 34, fill: yellow },
        ],
    },
    diagonale: {
        shape: round,
        base: '#2676b8',
        border: orange,
        regions: [
            {
                d: 'M34 112Q32 74 62 54Q98 34 134 50Q170 70 168 108Q166 142 128 152Q86 162 58 146Q38 134 34 112Z',
                fill: green,
                thread: 'a',
            },
            { d: 'M108 114L128 82H140L160 114Z', fill: red, thread: 'b' },
            { d: 'M54 88L74 58L92 88Z', fill: pine, thread: 'b' },
            { d: 'M52 152L46 142L142 38L152 48Z', fill: yellow, thread: 'a' },
            { d: 'M0 122H200V200H0Z', fill: navy, thread: 'c' },
        ],
        texts: [
            { text: 'DIAGONALE', x: 100, y: 139, size: 15, fill: yellow },
            { text: '180', x: 100, y: 171, size: 36, fill: white },
        ],
    },
};
