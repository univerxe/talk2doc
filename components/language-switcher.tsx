"use client"

import { Globe } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

interface LanguageSwitcherProps {
  language: string
  onLanguageChange: (lang: string) => void
}

export default function LanguageSwitcher({ language, onLanguageChange }: LanguageSwitcherProps) {
  const languages = [
    "🇬🇧 English",
    "🇰🇷 Korean",
    "🇨🇳 Chinese",
    "🇻🇳 Vietnamese",
    "🇹🇭 Thai",
    "🇺🇿 Uzbek",
    "🇳🇵 Nepali",
    "🇮🇩 Indonesian",
    "🇵🇭 Filipino",
    "🇷🇺 Russian",
    "🇯🇵 Japanese",
  ]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <Globe className="w-4 h-4" />
          <span className="hidden xs:inline">{language}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-96 overflow-y-auto">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang}
            onClick={() => onLanguageChange(lang)}
            className={language === lang ? "bg-accent" : ""}
          >
            {lang}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
