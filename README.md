# FEMMED Elbląg

[Podgląd strony](https://femmed-elblag-podglad.vercel.app/) · [Strona gabinetu](https://femmed.com.pl/)

To statyczna wersja projektu strony FEMMED. Rejestracja online prowadzi do kalendarza placówki lub do profilu wybranego specjalisty w serwisie ZnanyLekarz. Strona nie zapisuje danych pacjentów.

## Podgląd lokalny

Po pobraniu repozytorium otwórz plik `dist/index.html` w przeglądarce. Zachowaj układ katalogów, aby przeglądarka wczytała zdjęcia, style i fonty.

## Edycja strony

| Plik | Zawartość |
| --- | --- |
| `content.json` | Cennik, informacje o płatnościach i odpowiedzi na pytania pacjentów |
| `build.mjs` | Układ strony, dane kontaktowe, godziny przyjęć, lista specjalistów i odnośniki do rejestracji |
| `dist/style.css` | Kolory, typografia i układ na telefonach i komputerach |
| `dist/main.js` | Wyszukiwarka cen, filtr specjalizacji, galeria i godziny przyjęć |
| `dist/assets/` | Logo, zdjęcia, fonty i ich licencje |

Po zmianie danych lub szablonu uruchom poniższe polecenia w głównym katalogu projektu. Wystarczy Node.js, bez instalowania dodatkowych pakietów. Projekt sprawdzono w Node.js 24.

```sh
node build.mjs
node --check dist/main.js
node check.mjs
```

Pierwsze polecenie nadpisuje tylko `dist/index.html`. Pozostałe pliki w `dist/` są częścią kodu źródłowego. Zachowaj je przy kolejnych aktualizacjach.

Skrypt `check.mjs` sprawdza m.in. liczbę usług, specjalistów i odnośników do rejestracji. Po dodaniu lub usunięciu pozycji zaktualizuj odpowiednie wartości w teście.

## Publikacja

Na serwer WWW skopiuj zawartość katalogu `dist/`. Wersja podglądowa ma znacznik `noindex`. Przed uruchomieniem strony pod docelową domeną potwierdź ceny, godziny przyjęć i odnośniki do rejestracji. Cennik i dane gabinetu nie synchronizują się automatycznie z serwisem FEMMED.
