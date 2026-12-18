"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useApp } from "@/context/app-context";
import { AUDIO_TRACKS, MAP_PINS } from "@/data/tourism";
import type { Lang } from "@/lib/i18n";

const GUIDE_TEXT: Record<string, Record<Lang, string>> = {
  kolsai: {
    kk: "Көлсай — Алматы облысындағы тау көлдері. Белгіленген соқпақта қалыңыз.",
    ru: "Кольсай — горные озёра в Алматинской области. Оставайтесь на тропе.",
    en: "Kolsai is a set of alpine lakes in Almaty Region. Stay on the marked trail.",
  },
  burabay: {
    kk: "Бурабай — Ақмоладағы орман мен көл. Қоқысты арнайы орынға салыңыз.",
    ru: "Бурабай — лес и озёра в Акмолинской области. Складывайте мусор в отведённые места.",
    en: "Burabay is forest and lakes in Akmola. Use the waste points.",
  },
  bozjyra: {
    kk: "Бозжыра — Маңғыстаудағы бор шатқал. Тек белгіленген жолмен жүріңіз.",
    ru: "Бозжыра — меловой каньон в Мангистау. Двигайтесь только по отмеченной дороге.",
    en: "Bozjyra is a chalk canyon in Mangystau. Use only the marked track.",
  },
  aksu: {
    kk: "Ақсу-Жабағылы — Түркістан облысындағы қорық. Өсімдік жұлуға болмайды.",
    ru: "Аксу-Жабаглы — заповедник в Туркестанской области. Не срывайте растения.",
    en: "Aksu-Zhabagly is a reserve in Turkestan Region. Do not pick plants.",
  },
};

export function AudioFeature() {
  const { lang, t } = useApp();
  const [track, setTrack] = useState("kolsai");
  const [playing, setPlaying] = useState(false);
  const [audioLang, setAudioLang] = useState<Lang>(lang);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    setAudioLang(lang);
  }, [lang]);

  const togglePlay = () => {
    if (playing) {
      speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    const text = GUIDE_TEXT[track]?.[audioLang] ?? "";
    const u = new SpeechSynthesisUtterance(text);
    u.lang = audioLang === "kk" ? "kk-KZ" : audioLang === "ru" ? "ru-RU" : "en-US";
    u.onend = () => setPlaying(false);
    utterRef.current = u;
    speechSynthesis.speak(u);
    setPlaying(true);
  };

  useEffect(() => () => speechSynthesis.cancel(), []);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full justify-start text-turquoise">
          {t("common.open")} →
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("feat.audio.title")}</DialogTitle>
        </DialogHeader>
        <div className="flex gap-2">
          {(["kk", "ru", "en"] as Lang[]).map((l) => (
            <Button
              key={l}
              size="sm"
              variant={audioLang === l ? "default" : "ghost"}
              onClick={() => setAudioLang(l)}
            >
              {l.toUpperCase()}
            </Button>
          ))}
        </div>
        <ul className="space-y-2">
          {AUDIO_TRACKS.map((tr) => (
            <li key={tr.id}>
              <button
                type="button"
                onClick={() => setTrack(tr.id)}
                className={`flex w-full items-center justify-between rounded-xl border p-3 text-sm ${
                  track === tr.id ? "border-turquoise bg-turquoise/5" : ""
                }`}
              >
                {MAP_PINS.find((p) => p.id === tr.id)?.name[lang]}
                <span className="text-navy/40">{tr.duration}</span>
              </button>
            </li>
          ))}
        </ul>
        <Button onClick={togglePlay} className="w-full gap-2">
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          <Volume2 className="h-4 w-4" />
          {playing
            ? lang === "kk"
              ? "Тоқтату"
              : lang === "ru"
                ? "Пауза"
                : "Pause"
            : lang === "kk"
              ? "Тыңдау"
              : lang === "ru"
                ? "Слушать"
                : "Play"}
        </Button>
        <p className="text-xs text-navy/50">{GUIDE_TEXT[track]?.[audioLang]}</p>
      </DialogContent>
    </Dialog>
  );
}
