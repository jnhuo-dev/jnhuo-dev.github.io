---
title: PDF → Image Converter
summary: A small Windows program that turns a PDF into high-resolution images, one per page (PNG or JPG).
type: Python tool
role: Personal project
---

A program that saves each page of a PDF as a high-resolution image. Pick the resolution (DPI), format (PNG or JPG), page range and output folder, then press "Convert." You can also drag a PDF onto the exe icon to open it, and convert several PDFs at once.

## Folder structure

```
PdfToImage/
├─ pdf_to_image.py       all the code (about 200 lines)
├─ PDF이미지변환.spec     PyInstaller build settings
├─ .venv/                 virtual environment (libraries for this project only)
├─ build/                 intermediate build files
└─ dist/                  the finished exe
```

The feature is small, so all the code fits in one file. The other folders are for the runtime environment and distribution.

## Libraries

| Library | Kind | Role |
|---|---|---|
| `tkinter`, `ttk` | Standard library | The window, buttons, inputs and progress bar |
| `filedialog`, `messagebox` | Standard library (tkinter) | File and folder pickers, alert dialogs |
| `threading` | Standard library | Runs the conversion in the background so the window doesn't freeze |
| `os`, `sys` | Standard library | Paths, creating folders, receiving dragged-in files |
| `ctypes` | Standard library | Calls a Windows setting so text stays sharp on high-DPI monitors |
| `pymupdf` (`fitz`) | Third-party | Opens the PDF and renders pages to images |
| PyInstaller | Build tool | Bundles everything into a single exe that runs without Python installed |

PyMuPDF is the only third-party library. Everything else ships with Python.

## Code structure

The file has three main parts.

- **`parse_pages()`** — turns the page input text (`"1-3, 5, 8-"`) into a list of page numbers. It's pure calculation with nothing to do with the UI, so it lives outside the class.
- **The `App` class** — builds the window, takes user input and runs the conversion.
- **`main()`** — the entry point. Creates the window and launches `App`.

### How the methods connect

```
main()
 └─ App.__init__()            builds the UI; calls set_files() if files were dropped in
      ├─ pick_files() ──→ set_files()     choose PDFs
      ├─ pick_out()                        choose output folder
      └─ start()          "Convert" button or Enter
           │  validate input (any files? DPI 36–1200)
           └─ run worker() on a new thread
                ├─ parse_pages()          interpret the page range
                ├─ fitz.open() → get_pixmap() → save()   for each page
                ├─ ui(...)                ask to update progress bar and status
                └─ ui(finish)             show the result and offer to open the folder
```

The key idea is **separating the UI thread from the work thread**. If the conversion ran on the same thread as the window, the window would show "Not responding" until it finished. So `start()` only validates, and the real work goes to `worker()` on its own thread.

But tkinter widgets are only safe to change from the UI thread. So `worker()` never touches the UI directly; it goes through `ui()`, which uses `root.after(0, ...)` to ask the UI thread to "do this on your next turn."

### Small touches

- If one file fails, `try/except` catches it and the remaining files keep converting. All failures are shown together at the end.
- A `busy` flag disables the button during conversion so it can't be pressed twice.
- Page numbers in file names are padded to the PDF's page count (`p01`, `p001`) so they sort correctly in File Explorer.

## Python refresher

A few bits of syntax that are easy to forget.

- **`if __name__ == "__main__":`** — calls `main()` only when this file is run directly, not when another file `import`s it.
- **`**pad`** — unpacks the dictionary `{"padx": 8, "pady": 4}` into `padx=8, pady=4`, to reuse the same spacing in many places.
- **`lambda e: self.start()`** — a short unnamed function, used to say in one line what a key press should do.
- **`f"{pno + 1:0{digits}d}"`** — a format spec inside an f-string: pad the number to `digits` places with zeros (e.g. 3 → `003`).
- **`threading.Thread(..., daemon=True)`** — a daemon thread ends when the window closes, so the program doesn't linger if you close it mid-conversion.
- **`tk.StringVar()`** — a variable bound to text on screen. Change the value and the screen updates with it.
