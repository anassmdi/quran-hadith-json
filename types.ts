/***** Quran json Types *****/

export class Surah {
    id: number;             // id of surah
    name: string;           // name of surah (in arabic)
    type: 'مكية' | 'مدنية';   // type of surah
    total: number;          // total numbers of surah's ayahs
    ayahs: Ayah[];          // ayahs list
}

export class Ayah {
    id: number;             // id of ayah
    text: string;           // ayah's Arabic text (with tashkeel)
    text_simple: string;    // ayah's Arabic text (no tashkeel)
    text_en: string;        // ayah's English text (transliteration)
    tafsir: string;         // tafsir (arabic explanation of ayah's text)
    part?: number;          // juz' (defines where new juz' starts)
    hizb?: number;          // hizb (defines where new hizb starts)
    sajda?: boolean;        // sajda (defines when is sajda)
}


// Usage :
const surahs: Surah[] = quran.json;

/***** Hadith Books json Types *****/

export class HadithsBook {
    id: number;                 // id of book
    title: string;              // arabic title of book
    total: number;              // total number of hadiths in the book
    chapters: HadithsChapter[]; // list of book chapters
}

export interface HadithsChapter {
    id: number;                 // id of chapter
    title: string;              // arabic title of chapter
    hadiths: Hadith[];          // list of chapter hadiths
}

export interface Hadith {
    id: number;                 // id number of hadith (sequential)
    text: string;               // hadith arabic text
}

// Usage :
const the_9_books: HadithsBook[] = the_9_books.json;
