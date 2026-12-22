# 3.9.1

## Deutsch

- „Bewegung beschreiben“ mit einem Sprachmodell auf deinem Rechner gibt es im Browser nicht mehr. Damit eine Webseite das Modell erreicht, muss man in LM Studio CORS einschalten — und dann darf jede Webseite, die du offen hast, es benutzen. Das ist mir für alle zu unsicher. Bewegungen erzeugst du wie zuvor: Vorlage, Bilder und Stärke stellst du selbst ein.
- Hast du es benutzt? Dann schalte CORS in LM Studio wieder aus: den Server mit „lms server stop“ anhalten und einmal ohne --cors starten, oder CORS in den Einstellungen des Servers abschalten.
- Die Startseite ist neu: Eine Figur läuft durch die Landschaft und zeigt, was der Editor aus einem einzigen Bild macht. Mit den Knöpfen darunter steht, läuft, rennt oder springt sie. Bäume, Stadt, Wiese und Tiere sind passend dazu neu gezeichnet.
- „Skizze zu Pixel-Art“ zum Ausprobieren findest du jetzt auf der Seite Funktionen.

## English

- “Describe the movement” with a language model on your computer is no longer available in the browser. For a website to reach the model, you have to switch on CORS in LM Studio — and then any website you have open may use it. That is not safe enough for everyone. You make movements as before: you set template, frames and strength yourself.
- Did you use it? Then switch CORS off again in LM Studio: stop the server with “lms server stop” and start it once without --cors, or switch CORS off in the server settings.
- The start page is new: a character walks through the scenery and shows what the editor makes out of a single drawing. With the buttons below it stands, walks, runs or jumps. Trees, city, meadow and animals have been redrawn to match.
- You can now try “sketch to pixel art” on the Features page.

# 3.9.0

## Deutsch

- Bewegung beschreiben statt einstellen: Läuft auf deinem Rechner ein Sprachmodell, zum Beispiel in LM Studio, kannst du im Fenster „Bewegung erzeugen“ einfach hinschreiben, was die Figur tun soll — „müder, schwerer Gang“ oder „panisch weglaufen“. Das Modell stellt Vorlage, Bilder und Stärke ein, du siehst das Ergebnis sofort in der Vorschau, kannst nachstellen und erzeugst wie bisher selbst. Auch „etwas schwächer“ oder „doppelt so langsam“ geht. Passt keine Vorlage, etwa beim Tanzen, steht das dabei.
- Das Sprachmodell ist freiwillig und ab Werk aus. Eingeschaltet wird es unter Einstellungen → KI (lokal), dort steht auch, wie du es verbindest. Der Editor nimmt nur Adressen auf deinem Rechner oder in deinem Heimnetz an: Deine Beschreibung geht nicht ins Internet, und deine Zeichnungen werden gar nicht übertragen.
- Verschobene Auswahl geht nicht mehr verloren: Hattest du etwas verschoben und noch nicht abgesetzt, fehlte es beim Speichern, im Autosave, beim Projektwechsel, beim Duplizieren und in den Exporten. Jetzt ist es überall dabei.
- Bewegung erzeugen: Mehrmals probieren verändert die Figur nicht mehr. Du bleibst danach auf dem Ausgangsbild stehen, statt zu den neuen Frames zu springen — vorher rechnete der nächste Versuch aus dem Ergebnis des letzten, und die Figur wanderte jedes Mal ein Stück.
- Gelenke wandern mit dem Bild, wenn du die Größe änderst, zuschneidest, zentrierst, spiegelst oder drehst. „Gelenk setzen“ bleibt nach einem Ebenenwechsel nicht mehr hängen, und Esc beendet es.
- Gesperrte Ebenen bleiben wirklich, wie sie sind — auch bei den Pfeiltasten, beim Spiegeln und Drehen einer Auswahl und beim Ausschneiden, Einfügen, Verschieben, Leeren und Verknüpfen in der Timeline.
- Masken und Auswahl: Verschiebst du etwas in der Maske, landet es wieder in der Maske und nicht mehr im Bild. Und füllst du eine schwebende Auswahl und änderst danach ihre Größe, bleibt die neue Farbe.
- Palette rückgängig machen: Benutzt ein später angelegter Sprite die Palette schon, bleibt sie erhalten — vorher zeigte er falsche Farben.
- Fotos mit sehr vielen freien Farben: Über 65.280 davon in einem Sprite wurden falsch gespeichert, jetzt stimmen sie. Die .sb-Datei hat nicht so viel Platz, dort werden bei so vielen Farben die letzten kaum sichtbar gerundet.
- Sicherer bei fremden Dateien: Namen und Farben aus einer Datei können im Editor keinen Code mehr ausführen.

## English

- Describe a movement instead of setting it up: if a language model runs on your computer, for example in LM Studio, you can simply write what the figure should do in the “Make a movement” dialog — “tired, heavy walk” or “running away in panic”. The model sets template, frames and strength, you see the result in the preview right away, can adjust it, and generate it yourself as before. “A bit weaker” or “twice as slow” works too. If no template fits, dancing for example, it says so.
- The language model is optional and switched off by default. Switch it on under Settings → AI (local), which also explains how to connect it. The editor only accepts addresses on your computer or home network: your description does not go to the internet, and your drawings are not transferred at all.
- A moved selection no longer gets lost: if you had moved something and not put it down yet, it was missing when saving, in the autosave, when switching projects, when duplicating and in the exports. Now it is included everywhere.
- Make a movement: trying several times no longer changes the figure. You stay on the frame you started from instead of jumping to the new frames — before, the next attempt was computed from the result of the last one, and the figure drifted a little each time.
- Joints travel with the image when you resize, trim, centre, flip or rotate it. Setting a joint no longer gets stuck after you switch layers, and Esc ends it.
- Locked layers really stay as they are — also with the arrow keys, when flipping and rotating a selection, and when cutting, pasting, moving, clearing and linking in the timeline.
- Masks and selections: if you move something inside a mask, it lands back in the mask and no longer in the image. And if you fill a floating selection and then resize it, the new colour stays.
- Undoing a palette: if a sprite you created later already uses the palette, it is kept — before, that sprite showed wrong colours.
- Photos with a great many free colours: more than 65,280 of them in one sprite were saved incorrectly, now they are right. The .sb file does not have that much room, so with that many colours the last ones are rounded there, barely visibly.
- Safer with files from others: names and colours in a file can no longer run code in the editor.

# 3.8.0

## Deutsch

- Auswahl in eine eigene Ebene: Wähl einen Teil deiner Figur aus — mit Lasso, Rechteck oder Zauberstab — und drück den neuen Knopf im Ebenen-Panel oder in der Timeline-Leiste. Der Teil wird aus der aktiven Ebene herausgenommen und sitzt danach allein in einer neuen Ebene darüber, an genau derselben Stelle. So zerlegst du eine fertig gezeichnete Figur Stück für Stück in Kopf, Rumpf, Arme und Beine, und kannst jedes Teil einzeln bewegen und drehen. Das gilt nur für den Frame, in dem du gerade bist; teilt sich die Zelle ihr Bild mit anderen Frames, wird sie vorher nur für diesen Frame gelöst. Ein Undo macht alles auf einmal rückgängig.
- Körperteil und Gelenk: Jede Ebene kann jetzt ein Körperteil sein. Im Ebenen-Panel wählst du unter „Körperteil“, was die Ebene ist — Kopf, Rumpf, Arm hinten oder vorne, Bein hinten oder vorne, Waffe. Dabei wird gleich ein Gelenk geraten: bei Armen und Beinen oben in der Mitte des Teils (Schulter, Hüfte), bei Kopf, Rumpf und Waffe unten (Hals, Hüftlinie, Griff). Sitzt es daneben, drückst du „Gelenk“ und klickst auf die Fläche — du triffst dabei auch die Grenze zwischen zwei Pixeln, nicht nur Pixelmitten. Alle Gelenke der Figur stehen als gelbe Ringe im Bild, das der aktiven Ebene kräftig. Das Ganze hängt an der Ebene: Es wandert beim Kopieren und Sortieren mit, lässt sich mit Undo zurücknehmen und steckt im gespeicherten Projekt und in der .sb-Datei. Die Desktop-App kann das ab Version 1.8.0 genauso.
- Hinteres Glied auf Knopfdruck: Hat eine Ebene die Rolle „Arm vorne“ oder „Bein vorne“, erscheint im Ebenen-Panel der Knopf „Hinten“. Er legt daraus das hintere Glied an — dieselbe Form eine Stufe dunkler, ganz unten im Stapel, mit demselben Gelenk. Passt die dunklere Farbe schon in deine Palette, bekommt sie deren Nummer, sonst wird sie eine freie Farbe. Das ist der Griff, mit dem Pixel-Art seit jeher Tiefe erzeugt, und von Hand wäre es für jedes Glied dasselbe Duplizieren, Abdunkeln und Hinunterschieben. Gibt es das hintere Glied schon, verschwindet der Knopf.
- Eigene Körperteile mit der Rolle „Frei“: Ein Schwanz passt in keine feste Rolle — er gehört nicht zum Rumpf, soll aber auch nicht wie ein Bein schwingen. Mit „Frei“ bringt die Ebene ihre Bewegung selbst mit: zwei Regler sagen, wie weit sie ausschwingt und wann im Takt (0° mit den vorderen Beinen, 180° dagegen, 90° dazwischen). Damit gehen Schwanz, Ohren, Umhang, Schal, Fühler und Flügel, ohne dass es für jedes Anhängsel eine eigene Rolle braucht. Das Gelenk wird dabei besonders geraten: an die Stelle des Teils, die zur Bildmitte zeigt — beim Schwanz links oben ist das seine untere rechte Ecke, beim Ohr die Unterkante, und beides sitzt damit genau dort, wo es am Körper hängt. Bei einmaligen Bewegungen wie Sprung oder Schlag hat „im Takt“ keine Bedeutung, dort gibt es keinen Takt.
- Bewegung erzeugen: Hast du eine Figur in Körperteile zerlegt, rechnet „Erzeugen“ im Ebenen-Panel daraus eine Animation — Stehen, Laufen, Rennen, Sprung, Schlag, Treffer oder Tod. Im Fenster wählst du die Bewegung, die Zahl der Bilder und die Stärke und siehst die Figur gleich daneben laufen. Die Frames werden hinten angehängt und bekommen einen Tag mit dem Namen der Bewegung; gibt es den Tag schon, werden seine Frames ersetzt — so probierst du die Stärke durch, ohne hinterher aufzuräumen. Gerechnet wird immer aus dem Frame, in dem du gerade bist, und der bleibt unangetastet. Alles zusammen ist ein einziger Undo-Schritt. Was herauskommt, ist ein Rohentwurf, an dem du von Hand weiterarbeitest: Jedes Teil dreht um sein eigenes Gelenk, eine Figur fällt deshalb beim Tod nicht um, sondern sackt zusammen. Schneide die Teile am besten mit ein wenig Überlappung aus, dann hält die Figur auch in kräftigen Posen zusammen.
- Laufen für Vierbeiner: Eine eigene Vorlage für Hund, Katze und Pferd. Eigene Rollen braucht es dafür nicht — die beiden Vorderbeine bekommen „Arm vorne“ und „Arm hinten“, die Hinterbeine „Bein vorne“ und „Bein hinten“, wobei vorne und hinten hier näher und ferner zum Betrachter meint. Gelaufen wird im Trab, also über Kreuz: das nahe Vorderbein mit dem fernen Hinterbein. Anders als beim Zweibeiner schwingen alle vier Beine gleich weit — ein Hund mit kurz trippelnden Vorderbeinen sieht lahm aus.
- Ein Gelenk einzeln prüfen: Im Fenster „Bewegung erzeugen“ wählst du unter „Prüfen“ ein einzelnes Körperteil — dann bewegt sich nur dieses, der Rest der Figur steht still. So siehst du sofort, ob sein Gelenk richtig sitzt, statt es in der ganzen Bewegung suchen zu müssen. Dazu kannst du die Vorschau anhalten und mit dem Regler Bild für Bild durchgehen, um eine Stellung genau anzusehen. Beides gilt nur fürs Ansehen: erzeugt werden immer alle Teile.

## English

- Selection into its own layer: select a part of your figure — with the lasso, rectangle or magic wand — and press the new button in the layers panel or the timeline bar. The part is taken out of the active layer and ends up alone in a new layer above it, in exactly the same place. That is how you split a finished figure piece by piece into head, body, arms and legs, so you can move and rotate each part on its own. It only affects the frame you are in; if the cel shares its image with other frames, it is unlinked for this frame first. One undo takes the whole thing back.
- Body part and joint: every layer can now be a body part. In the layers panel, “Body part” says what the layer is — head, body, arm back or front, leg back or front, weapon. A joint is guessed right away: for arms and legs at the top centre of the part (shoulder, hip), for head, body and weapon at the bottom (neck, hip line, grip). If it sits wrong, press “Joint” and click on the canvas — you can hit the border between two pixels, not just pixel centres. Every joint of the figure shows as a yellow ring on the image, the active layer's one brighter. All of it belongs to the layer: it travels along when you copy and reorder, undo takes it back, and it is kept in the saved project and in the .sb file. The desktop app can do the same from version 1.8.0 on.
- Back limb at the press of a button: when a layer has the role “Arm, front” or “Leg, front”, the layers panel shows a “Back one” button. It creates the back limb from it — the same shape one shade darker, at the very bottom of the stack, with the same joint. If the darker colour already fits your palette it gets that number, otherwise it becomes a free colour. This is how pixel art has always created depth, and by hand it would be the same duplicate-darken-move-down for every limb. Once the back limb exists, the button goes away.
- Custom body parts with the role “Free”: a tail fits none of the fixed roles — it is not part of the body, but it should not swing like a leg either. With “Free” the layer brings its own movement: two sliders say how far it swings and when in the cycle (0° with the front legs, 180° against them, 90° in between). That covers tails, ears, capes, scarves, antennae and wings without a separate role for every appendage. The joint is guessed in a special way here: at the point of the part facing the centre of the image — for a tail at the top left that is its bottom right corner, for an ear the bottom edge, and both sit exactly where the part meets the body. For one-shot movements like a jump or an attack, “in time” means nothing — there is no cycle to shift through.
- Make a movement: once you have split a figure into body parts, “Make it” in the layers panel computes an animation from them — idle, walk, run, jump, attack, hit or death. In the dialog you pick the movement, the number of frames and the strength, and watch the figure move right beside it. The frames are appended and get a tag named after the movement; if that tag already exists, its frames are replaced, so you can try strengths out without cleaning up afterwards. Everything is computed from the frame you are in, and that frame stays untouched. All of it is a single undo step. What comes out is a rough draft to work on by hand: every part turns around its own joint, which is why a figure does not topple over on death but collapses. Cut the parts with a little overlap and the figure holds together even in strong poses.
- Walking on four legs: a template of its own for dogs, cats and horses. It needs no extra roles — the two front legs take “Arm, front” and “Arm, back”, the hind legs “Leg, front” and “Leg, back”, where front and back mean nearer to and further from the viewer. The gait is a trot, so the legs move crosswise: the near front leg with the far hind leg. Unlike a two-legged figure, all four swing equally far — a dog with short-stepping front legs looks lame.
- Check one joint on its own: in the “Make a movement” dialog, “Check” lets you pick a single body part — then only that one moves and the rest of the figure stands still. That shows you right away whether its joint sits right, instead of hunting for it inside the whole movement. You can also pause the preview and step through it frame by frame with the slider to look at one pose closely. Both are for looking only: generating always uses every part.

# 3.7.4

## Deutsch

- Am Handy stand beim Schattieren die Zeile mit der Farbreihe über den Rand hinaus, die Beschriftung lief aus dem Bild. Die Werkzeug-Optionen brechen jetzt um.

## English

- On phones the shading tool's colour ramp row ran past the edge and its label was cut off. Tool options now wrap onto a second line.

# 3.7.3

## Deutsch

- Angepinnte Panels erkennst du an einem blauen Punkt am Icon in der Seitenleiste, wie in der Desktop-App. Ein Klick darauf springt zum Panel.

## English

- Pinned panels now show a blue dot on their icon in the side bar, just like the desktop app. Clicking it jumps to the panel.

# 3.7.2

## Deutsch

- Startseite aufgeräumt: Bei „Probier’s einfach aus.“ (vorher „Mal einfach los.“) steht Bitty jetzt oben neben dem Raster, am Handy über dem Raster. Der Text zur Skizze sagt klarer, wie du dein Foto öffnest.

## English

- Home page tidied up: at “Give it a try.” (formerly “Just start painting.”) Bitty now sits at the top next to the grid, and above it on phones. The sketch text says more clearly how to open your photo.

# 3.7.1

## Deutsch

- Zuletzt geöffnete Projekte: Unter „Datei“ → „Zuletzt geöffnet“ stehen deine anderen Projekte in diesem Browser, das zuletzt benutzte zuerst. Ein Klick öffnet es.
- Projektdateien wie in der Desktop-App: „Projekt sichern“ schreibt jetzt eine .sb-Datei, dieselbe, die die Desktop-App öffnet und speichert. So wanderst du ohne Umweg zwischen Browser und Desktop. Ältere .json-Projekte öffnen sich weiter. Sprites, die größer sind als 1024 × 1024 Pixel (das geht nur in der Desktop-App), lässt das Web beim Öffnen weg und sagt dir, welche es sind.

## English

- Recent projects: “File” → “Recent projects” lists your other projects in this browser, the most recently used first. One click opens it.
- Project files like the desktop app: “Save project” now writes a .sb file, the same one the desktop app opens and saves. Move between browser and desktop without a detour. Older .json projects still open. Sprites larger than 1024 × 1024 pixels (only possible in the desktop app) are left out when opening on the web, and you are told which ones.

# 3.7.0

## Deutsch

- Kachelmodus für nahtlose Muster: In den Einstellungen (Strg+,) unter „Ansicht“ → „Kachelmodus“ steht dein Bild noch einmal daneben, ringsum, nur nebeneinander oder nur übereinander. Wer über den Rand malt, malt auf der anderen Seite weiter. Du kannst auch direkt auf den Kopien malen, so siehst du sofort, ob die Kanten zusammenpassen.
- Farbe ersetzen: Im Panel „Feinschliff“ wählst du bei „Von“ die alte und bei „Nach“ die neue Farbe. „Ersetzen“ tauscht sie überall aus, wahlweise in diesem Bild, auf der Ebene in allen Frames oder im ganzen Sprite. Mit Auswahl nur darin, gesperrte Ebenen bleiben, wie sie sind.
- Füllen ohne Zusammenhang: Schalte beim Füll-Eimer „Zusammenhängend“ aus, dann färbt ein Klick jede Stelle mit dieser Farbe im Bild um, auch getrennte Flächen.
- Eigene Pinsel: Wähle etwas aus und drück Strg+B (oder „Als Pinsel“ in der Auswahl-Leiste). Stift, Pinsel und Radierer setzen dann genau diese Form, in ihren eigenen Farben oder mit „Aktuelle Farbe“ einfarbig. Der Mauszeiger zeigt den Stempel vorher an. Strg+B ohne Auswahl oder × bringt den normalen Pinsel zurück. Mit „Speichern“ behältst du einen Pinsel. Unter „Gespeicherte Pinsel“ steht er dann in jedem Projekt und jedem Sprite bereit, auch bei einer anderen Palette.
- Paletten als Datei: Im Paletten-Panel lädt „Laden …“ Paletten aus .gpl (GIMP, Aseprite), .hex (Lospec), .pal, .txt (Paint.NET) oder einem Bild wie dem PNG von Lospec. Farbnamen aus .gpl kommen mit. „Speichern …“ schreibt die angezeigte Palette als .gpl, .hex, .pal oder PNG.
- Schattieren mit Verlauf in eine Richtung: Neben „Verlauf“ wählst du, wo der Pinsel am stärksten ist. Das geht in der Mitte wie bisher oder oben, unten, links oder rechts, dann läuft er zur Gegenseite aus. So setzt du Licht und Schatten von einer Seite.
- Einstellungen an einem Ort: „Bearbeiten“ → „Einstellungen …“ (Strg+,) sammelt Sprache, Pixelraster, Kachelmodus, Pinselform und deine gespeicherten Pinsel, die du dort auch löschen kannst. Pixelraster, Kachelmodus und Sprache sind dafür aus dem Menü „Ansicht“ herausgewandert; die Pinselform steht weiter auch in der Werkzeugleiste.

## English

- Tiled mode for seamless patterns: in the settings (Ctrl+,) under “View” → “Tiled mode”, your picture is shown again next to itself, all around, side by side only or stacked only. Painting over the edge continues on the other side. You can also paint directly on the copies, so you see right away whether the edges match.
- Replace colour: in the “Finishing” panel, pick the old colour under “From” and the new one under “To”. “Replace” swaps it everywhere, in this picture, on the layer in all frames or in the whole sprite. With a selection only inside it; locked layers stay as they are.
- Non-contiguous fill: switch off “Contiguous” for the fill bucket and one click recolours every spot with that colour in the picture, even separate areas.
- Custom brushes: select something and press Ctrl+B (or “As brush” in the selection bar). Pencil, brush and eraser then place exactly this shape, in its own colours or in one colour with “Current colour”. The cursor shows the stamp beforehand. Ctrl+B without a selection or × brings back the normal brush. “Save” keeps a brush: under “Saved brushes” it is then ready in every project and every sprite, even with a different palette.
- Palettes as files: in the palette panel, “Load …” reads palettes from .gpl (GIMP, Aseprite), .hex (Lospec), .pal, .txt (Paint.NET) or an image such as the Lospec PNG. Colour names from .gpl come along. “Save …” writes the shown palette as .gpl, .hex, .pal or PNG.
- Shading with a one-sided gradient: next to “Gradient” you choose where the brush is strongest: in the middle as before, or at the top, bottom, left or right, fading towards the opposite side. Handy for light and shadow from one side.
- Settings in one place: “Edit” → “Settings …” (Ctrl+,) gathers language, pixel grid, tiled mode, brush shape and your saved brushes, which you can also delete there. Pixel grid, tiled mode and language moved there from the “View” menu; the brush shape is still in the toolbar too.

# 3.6.0

## Deutsch

- Menü „Ansicht“ → „Pixelraster anzeigen“: ohne Häkchen verschwinden die feinen Linien zwischen den Pixeln, und du siehst das Bild sauber.
- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- “View” menu → “Show pixel grid”: unchecked, the thin lines between pixels disappear and you see the picture clean.
- Small improvements and fixes.

# 3.5.0

## Deutsch

- Kacheln gedreht und gespiegelt setzen: Im Modus „Kacheln setzen“ drehst du die gewählte Kachel mit ↺ ↻ in 90°-Schritten oder spiegelst sie mit ↔ ↕ — auch mit den Tasten Z, Umschalt+Z, X und Y. Eine große Vorschau zeigt, wie sie gesetzt wird. Die Kachel selbst bleibt unverändert; die gedrehte Fassung wird beim Setzen eine eigene Kachel. So baust du Ecken und Ränder aus einer einzigen Kachel.
- „Unbenutzte entfernen“ fragt jetzt nach, bevor es Kacheln löscht.
- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- Place tiles rotated and flipped: in “Place tiles” mode you rotate the chosen tile in 90° steps with ↺ ↻ or flip it with ↔ ↕ — also with the keys Z, Shift+Z, X and Y. A large preview shows how it will be placed. The tile itself stays unchanged; the rotated version becomes a tile of its own when placed. That way you build corners and edges from a single tile.
- “Remove unused” now asks before it deletes tiles.
- Small improvements and fixes.

# 3.4.0

## Deutsch

- Kachelsätze wiederverwenden: Im Panel „Kacheln“ speicherst du den Satz einer Tilemap-Ebene unter einem Namen in die Bibliothek des Projekts — und holst ihn mit „Neue Ebene“ in jeden anderen Sprite oder legst seine Kacheln mit „Übernehmen“ in eine andere Ebene. Gespeichert werden die Farben, der Satz passt also auch zu einer anderen Palette.
- Kachelsätze als Datei für andere Projekte speichern und laden — laden geht auch mit einem fremden Kachelbild (PNG), das in Kacheln zerschnitten wird.
- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- Reuse tile sets: in the “Tiles” panel you save a tilemap layer’s set under a name to the project library — and bring it into any other sprite with “New layer”, or put its tiles into another layer with “Apply”. Colors are stored, so the set fits a different palette too.
- Save and load tile sets as files for other projects — loading also works with a foreign tile image (PNG), which is cut into tiles.
- Small improvements and fixes.

# 3.3.1

## Deutsch

- Schattieren wirkt jetzt auch auf schon gemalte Pixel: Farben, die nicht in der Farbreihe stehen, werden wie leere behandelt und bekommen zuerst die erste Farbe der Reihe.
- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- Shading now also works on pixels you already painted: colours that are not in the ramp are treated like empty ones and first get the first colour of the ramp.
- Small improvements and fixes.

# 3.3.0

## Deutsch

- Pinsel, Radierer und Schattieren malen jetzt wahlweise eckig oder rund — zwei Knöpfe hinter der Größe. Der runde Pinsel ist so gerastert, wie man es in Pixel-Art macht: 3 px ein Plus, 5 px ein runder Fleck.
- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- Brush, eraser and shade can now paint square or round — two buttons after the size. The round brush is rasterised the pixel-art way: 3 px is a plus, 5 px a round dot.
- Small improvements and fixes.

# 3.2.33

## Deutsch

- Neues Werkzeug Schattieren (D): ein Stift, der sich mit jedem Strich durch eine Farbreihe arbeitet. Tippe in der Farbzeile Farben in der Reihenfolge an, in der sie aufeinander folgen sollen, z. B. drei Rottöne — ein leerer Pixel bekommt zuerst die erste, jeder weitere Strich darüber die nächste. Gedrückt halten wirkt wie eine Airbrush: wo der Pinsel länger bleibt, geht es von selbst weiter, immer schneller; Rechtsklick läuft die Reihe andersherum. „Abstufungen" erzeugt aus einer Farbe passende hellere und dunklere Töne, der Balken-Knopf ordnet die Reihe nach Farbstufen, „Verlauf" macht den Pinsel weich. Umrisse und andere Farben bleiben unberührt.
- Mehrere Bereiche auswählen: Mit Umschalt kommt eine neue Auswahl zur bestehenden dazu, mit Strg wird sie abgezogen — bei Rechteck, Lasso und Farbwahl. Am Handy gibt es dafür die Knöpfe „Neu", „+" und „−".
- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- New Shade tool (D): a pen that works through a colour ramp with every stroke. Tap colours in the colour bar in the order they should follow each other, e.g. three reds — an empty pixel first gets the first one, every further stroke over it the next. Keeping it pressed works like an airbrush: wherever the brush stays longer it moves on by itself, faster and faster; right click runs the ramp the other way round. “Shades” creates matching lighter and darker tones from one colour, the bars button sorts the ramp by shades, “Gradient” makes the brush soft. Outlines and other colours stay untouched.
- Select several areas: with Shift a new selection is added to the current one, with Ctrl it is subtracted — for marquee, lasso and color select. On phones use the “New”, “+” and “−” buttons.
- Small improvements and fixes.

# 3.2.32

## Deutsch

- Übersichtlichere Timeline am Handy: Die Knöpfe stehen jetzt in drei Reitern — Frames, Ebenen und Zellen —, Abspielen und Einstellungen bleiben immer sichtbar. Im Raster zeigen „Frames →" und „Ebenen ↓", was was ist, und jede Ebene hat wieder Schloss und den Schalter „Durchgehend".

## English

- A clearer timeline on phones: the buttons now sit in three tabs — Frames, Layers and Cels — while play and settings stay visible. In the grid, “Frames →” and “Layers ↓” show what is what, and every layer has its lock and the “Continuous” toggle again.

# 3.2.31

## Deutsch

- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- Small improvements and fixes.

# 3.2.30

## Deutsch

- Timeline höher oder niedriger ziehen: am oberen Rand der Timeline (oben angedockt am unteren). So siehst du mehr oder weniger Ebenen auf einmal — die Vorschaubilder behalten dabei ihre Größe. Doppelklick auf den Rand stellt wieder die Standardhöhe ein.
- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- Drag the timeline taller or shorter: at its top edge (at the bottom edge when docked at the top). You see more or fewer layers at once — the thumbnails keep their size. Double-click the edge for the default height again.
- Small improvements and fixes.

# 3.2.29

## Deutsch

- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- Small improvements and fixes.

# 3.2.28

## Deutsch

- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- Small improvements and fixes.

# 3.2.27

## Deutsch

- Größere Pinsel: Pinsel, Radierer und Spray gehen jetzt bis 300 px. Der Regler läuft logarithmisch, kleine Größen bleiben gut zu treffen; mit Alt + rechter Maustaste wachsen große Größen schneller.
- Kleinere Verbesserungen und Fehlerbehebungen.

## English

- Bigger brushes: brush, eraser and spray now go up to 300 px. The slider is logarithmic so small sizes stay easy to hit; with Alt + right-drag large sizes grow faster.
- Small improvements and fixes.

# 3.2.26

## Deutsch

- Größere Vorschaubilder in der Timeline: Direkt unter den Vorschaubildern liegt jetzt eine Trennlinie. Zieh sie nach unten, und die Bilder werden größer (bis 128 px) — mehr Ebenen machen sie nicht kleiner, die scrollen darunter, während die Bilder oben stehen bleiben. Ein Doppelklick auf die Linie stellt wieder „passend zur Breite“ ein. Die Größe wird mit der Oberfläche gespeichert.
- Neu auf der Startseite: Aus einer Skizze wird Pixel-Art. Lade ein Foto deiner Zeichnung (oder nimm die Beispiel-Skizze) — die Striche werden zur Kontur, geschlossene Flächen füllen sich mit Licht und Schatten. Größe (16, 24, 32) und Palette wählst du, „Im Editor weitermalen“ nimmt das Ergebnis mit. Das Bild bleibt in deinem Browser.
- Pfeiltasten in der Animation: Ohne Auswahl blättert `←` / `→` durch die Frames, `↑` / `↓` wechselt die Ebene. Mit Auswahl verschieben die Pfeile sie wie bisher.
- Paletten lassen sich jetzt komplett rückgängig machen: Farbe ändern, anhängen, duplizieren, einfügen, der Dialog „Bearbeiten“, Kopie anlegen und Löschen sind je ein Undo-Schritt.
- Neben der aktuellen Farbe gibt es ein Hex-Feld: `#6fa211` eintippen wählt die Farbe aus der Palette oder macht sie zur freien Farbe. Eine freie Farbe nimmt **+ In Palette** direkt als neue Nummer auf.

## English

- Larger thumbnails in the timeline: there is now a divider right below the thumbnails. Drag it down and the pictures grow (up to 128 px) — more layers don't shrink them, the layers scroll underneath while the thumbnails stay on top. Double-clicking the divider goes back to “fit to width”. The size is saved with the interface.
- New on the start page: a sketch turns into pixel art. Load a photo of your drawing (or take the example sketch) — the strokes become the outline, closed shapes fill in with light and shadow. Pick the size (16, 24, 32) and palette; “Keep painting in the editor” takes the result along. The picture stays in your browser.
- Arrow keys for animation: without a selection, `←` / `→` step through the frames and `↑` / `↓` switch the layer. With a selection the arrows still nudge it.
- Palettes can now be fully undone: changing, adding, duplicating and pasting a color, the “Edit” dialog, making a copy and deleting are one undo step each.
- Next to the current color there is a hex field: type `#6fa211` to pick that color from the palette or make it a free color. **+ To palette** adds a free color as a new number right away.

# 3.2.25

## Deutsch

- Farben eigene Namen geben: Im Fenster „Bearbeiten“ einer Palette steht neben jeder Farbe ein Namensfeld („Haut“, „Kontur“ …). Leer heißt sie einfach „Farbe 3“. Der Name erscheint im Tooltip, in der Farbzeile und bei der Pipette und wird mit dem Projekt gespeichert — die Desktop-App liest ihn mit.
- Per Rechtsklick auf ein Farbfeld lässt sich jede Farbe jetzt auch **entfernen**. Die Nummern dahinter rücken auf, das Bild sieht danach gleich aus (Pixel der entfernten Farbe werden zur gleichen Farbe an anderer Nummer oder zur freien Farbe), und Strg+Z holt sie zurück.

## English

- Give colors their own names: in a palette's “Edit” window every color has a name field (“Skin”, “Outline” …). Left empty it is simply “Color 3”. The name shows in the tooltip, the color row and the eyedropper, and it is saved with the project — the desktop app reads it too.
- Right-clicking a swatch now also lets you **remove** any color. The numbers after it move up, the image looks the same afterwards (pixels of the removed color become the same color at another number, or a free color), and Ctrl+Z brings it back.

# 3.2.24

## Deutsch

- Palette direkt im Raster bearbeiten: Am Ende steht ein leeres Feld mit **+** — ein Klick hängt eine Farbe an und öffnet gleich den Farbwähler. **Rechtsklick** auf ein Farbfeld dupliziert es, kopiert seine Farbe oder fügt eine kopierte ein; **Doppelklick** ändert die Farbe. Das geht auch bei eingebauten Paletten — dann entsteht automatisch eine eigene Kopie.
- Der Farbwähler öffnet sich jetzt am angeklickten Farbfeld statt in einer Ecke.
- Die Farben heißen nur noch „Farbe 1“, „Farbe 2“ … — Zusätze wie „hellster“, „dunkelster“ oder „Outline / Kontur“ sind weg.

## English

- Edit the palette right in the grid: at the end there is an empty **+** swatch — clicking it adds a color and opens the color picker right away. **Right-click** a swatch to duplicate it, copy its color or paste a copied one; **double-click** changes the color. This works for built-in palettes too — you get your own copy automatically.
- The color picker now opens at the swatch you clicked instead of in a corner.
- Colors are now simply called “Color 1”, “Color 2” … — extras like “lightest”, “darkest” or “Outline” are gone.

# 3.2.23

## Deutsch

- Neues Datei-Menü, aufgebaut wie in anderen Programmen: „Neu ▸“ bietet Projekt oder Sprite an, „Öffnen …“ nimmt Projekt-, Sprite- und Aseprite-Dateien (ein Projekt öffnet sich als eigenes, ein Sprite kommt ins offene dazu). „Projekt sichern“ und „Sprite sichern ▸“ sind getrennt; einen Sprite sicherst du als spritebit-Datei (.bitty) oder als Aseprite-Datei. „Sprite hinzufügen“ heißt jetzt „Sprites aus Projekt holen …“.
- Kleinere Verbesserungen an der Oberfläche.

## English

- New File menu, laid out like in other programs: “New ▸” offers project or sprite, “Open …” takes project, sprite and Aseprite files (a project opens as a project of its own, a sprite joins the open one). “Save project” and “Save sprite ▸” are separate; a sprite saves as a spritebit file (.bitty) or as an Aseprite file. “Add sprite” is now “Take sprites from project …”.
- Small improvements to the interface.

# 3.2.22

## Deutsch

- Outline: Im Panel lässt sich jetzt wählen, wo die Kante entsteht — **außen** um die Figur herum (wie bisher), **innen** auf ihren Randpixeln (die Figur bleibt gleich groß) oder **beides**.
- Das Panel „Aufräumen“ heißt jetzt „Feinschliff“.

## English

- Outline: the panel now lets you choose where the edge goes — **outside** around the shape (as before), **inside** on its border pixels (the shape keeps its size) or **both**.
- The “Cleanup” panel is now called “Finishing”.

# 3.2.21

## Deutsch

- Aseprite-Dateien: „Öffnen …“ und „Sprite hinzufügen …“ nehmen jetzt .aseprite und .ase an — mit Ebenen, Frames samt Dauer, verknüpften Zellen, Tags, Palette und Tilemaps. Datei → „Als Aseprite speichern …“ schreibt den aktuellen Sprite als .aseprite-Datei (Masken werden eingerechnet).
- Kleinere Verbesserungen an der Oberfläche.

## English

- Aseprite files: “Open …” and “Add sprite …” now take .aseprite and .ase — with layers, frames and their durations, linked cels, tags, palette and tilemaps. File → “Save as Aseprite …” writes the current sprite as an .aseprite file (masks are baked in).
- Small improvements to the interface.

# 3.2.20

## Deutsch

- Ebenen lassen sich jetzt auch direkt in der Timeline bedienen: neu, nach oben und unten, verdoppeln, zusammenführen, löschen, Maske und Deckkraft — wie in der Desktop-App. Das Panel „Ebenen“ bleibt.
- Neue Tastenkürzel: Strg+D hebt die Auswahl auf, Strg+Alt+N legt einen neuen Sprite an.

## English

- Layers can now be handled right in the timeline too: new, up and down, duplicate, merge, delete, mask and opacity — like in the desktop app. The “Layers” panel stays.
- New shortcuts: Ctrl+D drops the selection, Ctrl+Alt+N creates a new sprite.

# 3.2.19

## Deutsch

- Projekte: Der Browser hebt jetzt mehrere Projekte mit Namen auf. Datei → „Projekte …“ (oder ein Klick auf den Projektnamen oben) zeigt alle — öffnen, umbenennen, duplizieren, löschen. „Neues Projekt“ fragt nach dem Namen, und „Öffnen …“ legt eine Projektdatei als eigenes Projekt an, statt das offene zu ersetzen. Dein bisheriger Stand ist das erste Projekt in der Liste.
- Hilfslinien: Mit der Hand lässt sich jetzt die ganze Figur verschieben — einfach eine Kopfhöhe greifen. Neu ist „Sperren“, damit nichts versehentlich verrutscht. Der Modus „Verschieben“ und „An Figur anpassen“ sind weggefallen.

## English

- Projects: the browser now keeps several named projects. File → “Projects …” (or a click on the project name at the top) lists them all — open, rename, duplicate, delete. “New project” asks for a name, and “Open …” adds a project file as a project of its own instead of replacing the open one. Your existing work is the first project in the list.
- Guides: with the hand you can now move the whole figure — just grab a head line. New is “Lock”, so nothing slips by accident. The “Move” mode and “Fit to figure” are gone.

# 3.2.18

## Deutsch

- Kleinere Verbesserungen an der Oberfläche.

## English

- Small improvements to the interface.

# 3.2.17

## Deutsch

- Kleinere Verbesserungen an der Oberfläche.

## English

- Small improvements to the interface.

# 3.2.16

## Deutsch

- Kleinere Verbesserungen an der Oberfläche.

## English

- Small improvements to the interface.

# 3.2.15

## Deutsch

- Kleinere Verbesserungen an der Oberfläche.

## English

- Small improvements to the interface.

# 3.2.14

## Deutsch

- Hilfe → „Was ist neu?“ zeigt, was sich in den letzten Versionen geändert hat. Der Editor aktualisiert sich im Browser von selbst — hier siehst du, was dazugekommen ist.
- Kleinere Verbesserungen an der Oberfläche.

## English

- Help → “What's new?” shows what changed in the latest versions. The editor updates itself in the browser — this is where you see what's been added.
- Small improvements to the interface.
