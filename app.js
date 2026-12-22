{
const TR={
"Показати пароль":["Pokaż hasło","Show password","Passwort anzeigen"],
"Логін":["Login", "Username", "Benutzername"],
"Пароль":["Hasło", "Password", "Passwort"],
"Увійти":["Zaloguj się", "Sign in", "Anmelden"],
"Вийти":["Wyloguj się", "Sign out", "Abmelden"],
"Вхід":["Logowanie", "Sign in", "Anmeldung"],
"Неправильний логін або пароль.":["Nieprawidłowy login lub hasło.", "Wrong username or password.", "Benutzername oder Passwort falsch."],
"Немає зв’язку. Перевірте інтернет і спробуйте ще раз.":["Brak połączenia. Sprawdź internet i spróbuj ponownie.", "No connection. Check your internet and try again.", "Keine Verbindung. Prüfen Sie das Internet und versuchen Sie es erneut."],
"Забагато спроб. Зачекайте кілька хвилин.":["Za dużo prób. Poczekaj kilka minut.", "Too many attempts. Wait a few minutes.", "Zu viele Versuche. Warten Sie einige Minuten."],
"Цей користувач не має доступу до господарства.":["Ten użytkownik nie ma dostępu do gospodarstwa.", "This user has no access to the farm.", "Dieser Benutzer hat keinen Zugriff auf den Betrieb."],
"Базу даних ще не підключено.":["Baza danych nie jest jeszcze podłączona.", "The database is not connected yet.", "Die Datenbank ist noch nicht verbunden."],
"Завантаження…":["Wczytywanie…", "Loading…", "Wird geladen…"],
"Тестовий пілот.":["Pilot testowy.", "Test pilot.", "Testpilot."],
"Усі зміни збережено.":["Wszystkie zmiany zapisane.", "All changes saved.", "Alle Änderungen gespeichert."],
"Зберігаємо…":["Zapisywanie…", "Saving…", "Wird gespeichert…"],
"Немає зв’язку. Записи чекають на цьому пристрої":["Brak połączenia. Zapisy czekają na tym urządzeniu", "No connection. Records waiting on this device", "Keine Verbindung. Einträge warten auf diesem Gerät"],
"Не вдалося зберегти. Спробуємо ще раз. Чекають записів":["Nie udało się zapisać. Spróbujemy ponownie. Czeka zapisów", "Could not save. We will try again. Records waiting", "Speichern fehlgeschlagen. Neuer Versuch folgt. Wartende Einträge"],
"Запис уже змінив хтось інший. Показано його версію, вашу зміну не збережено":["Ktoś inny już zmienił ten zapis. Pokazano jego wersję, Twoja zmiana nie została zapisana", "Someone else has already changed this record. Their version is shown and your change was not saved", "Jemand anderes hat diesen Eintrag bereits geändert. Dessen Version wird angezeigt, Ihre Änderung wurde nicht gespeichert"],
"Немає дозволу на цю зміну":["Brak uprawnień do tej zmiany", "You do not have permission for this change", "Keine Berechtigung für diese Änderung"],
"Не збережено через зміну іншого користувача":["Nie zapisano z powodu zmiany innego użytkownika", "Not saved because of another user’s change", "Nicht gespeichert wegen der Änderung eines anderen Benutzers"],
"Спершу дочекайтеся зв’язку: на пристрої є незбережені записи.":["Najpierw poczekaj na połączenie: na urządzeniu są niezapisane dane.", "Wait for a connection first: this device has unsaved records.", "Warten Sie zuerst auf eine Verbindung: Auf diesem Gerät sind ungespeicherte Einträge."],
"Завантажити приклад":["Wczytaj przykład", "Load the example", "Beispiel laden"],
"Приклад завантажено.":["Wczytano przykład.", "Example loaded.", "Beispiel geladen."],
"Очистити всі дані":["Wyczyść wszystkie dane", "Clear all data", "Alle Daten löschen"],
"Очистити дані для всіх користувачів?":["Wyczyścić dane dla wszystkich użytkowników?", "Clear the data for all users?", "Daten für alle Benutzer löschen?"],
"Зникнуть поля, роботи, збір, приймання, тара, люди, фінанси, склад, план і сезони. Історія змін залишиться.":["Znikną pola, prace, zbiór, skup, skrzynki, ludzie, finanse, magazyn, plan i sezony. Historia zmian zostanie.", "Fields, work, harvest, intake, crates, people, finance, stock, plan and seasons will be removed. The change history stays.", "Flächen, Arbeiten, Ernte, Annahme, Kisten, Personen, Finanzen, Lager, Plan und Saisons werden entfernt. Der Änderungsverlauf bleibt."],
"Так, очистити":["Tak, wyczyść", "Yes, clear", "Ja, löschen"],
"Дані господарства":["Dane gospodarstwa", "Farm data", "Betriebsdaten"],
"Рік посадки не може бути пізнішим за сезон.":["Rok posadzenia nie może być późniejszy niż sezon.", "The year planted cannot be later than the season.", "Das Pflanzjahr darf nicht nach der Saison liegen."],
"Вкажіть рік посадки чотирма цифрами.":["Podaj rok posadzenia czterema cyframi.", "Enter the year planted with four digits.", "Geben Sie das Pflanzjahr vierstellig ein."],
"грн":["UAH","UAH","UAH"],
"Оранка":["Orka","Ploughing","Pflügen"],
"Висадка":["Sadzenie","Planting","Pflanzung"],
"Посів":["Siew","Sowing","Aussaat"],
"Полив":["Nawadnianie","Irrigation","Bewässerung"],
"Удобрення":["Nawożenie","Fertilising","Düngung"],
"Оприскування":["Oprysk","Spraying","Spritzung"],
"Обрізка":["Cięcie","Pruning","Schnitt"],
"Прополювання":["Pielenie","Weeding","Jäten"],
"Мульчування":["Ściółkowanie","Mulching","Mulchen"],
"Ремонт":["Naprawa","Repair","Reparatur"],
"Інше":["Inne","Other","Sonstiges"],
"Паливо":["Paliwo","Fuel","Kraftstoff"],
"Електроенергія":["Energia elektryczna","Electricity","Strom"],
"Оренда":["Dzierżawa","Rent","Pacht"],
"Податки":["Podatki","Taxes","Steuern"],
"Заробітна плата":["Wynagrodzenia","Wages","Löhne"],
"Будівельні матеріали":["Materiały budowlane","Building materials","Baumaterial"],
"Тара й пакування":["Opakowania","Packaging","Verpackung"],
"Сертифікація":["Certyfikacja","Certification","Zertifizierung"],
"Ремонт техніки":["Naprawa maszyn","Machinery repair","Maschinenreparatur"],
"Угіддя":["Pola","Fields","Flächen"],
"План":["Plan","Plan","Plan"],
"Роботи":["Prace","Work","Arbeiten"],
"Збір":["Zbiór","Harvest","Ernte"],
"Фінанси":["Finanse","Finance","Finanzen"],
"Склад":["Magazyn","Stock","Lager"],
"Доступи":["Uprawnienia","Access","Zugriff"],
"Приймання":["Skup","Intake","Annahme"],
"Тара":["Skrzynki","Crates","Kisten"],
"Люди":["Ludzie","People","Personen"],
"Історія":["Historia","History","Verlauf"],
"Сезони":["Sezony","Seasons","Saisons"],
"Простій":["Ugór","Fallow","Brache"],
"Поле":["Pole","Field","Feld"],
"Полуниця":["Truskawka","Strawberry","Erdbeere"],
"Румба":["Rumba","Rumba","Rumba"],
"Мальвіна":["Malwina","Malwina","Malwina"],
"Малина":["Malina","Raspberry","Himbeere"],
"Полка":["Polka","Polka","Polka"],
"Полана":["Polana","Polana","Polana"],
"Лохина":["Borówka","Blueberry","Heidelbeere"],
"Дюк":["Duke","Duke","Duke"],
"Блюкроп":["Bluecrop","Bluecrop","Bluecrop"],
"Порічка":["Porzeczka czerwona","Redcurrant","Rote Johannisbeere"],
"Роветта":["Rovada","Rovada","Rovada"],
"Обліпиха":["Rokitnik","Sea buckthorn","Sanddorn"],
"Чуйська":["Czujska","Chuyskaya","Tschuiskaja"],
"Томат":["Pomidor","Tomato","Tomate"],
"Огірок":["Ogórek","Cucumber","Gurke"],
"Перець":["Papryka","Pepper","Paprika"],
"На заморозку":["Do mrożenia","For freezing","Zum Einfrieren"],
"Свіжа":["Świeże","Fresh","Frisch"],
"Продаж готівкою":["Sprzedaż za gotówkę","Cash sale","Barverkauf"],
"Продаж за фактурою":["Sprzedaż na fakturę","Invoice sale","Verkauf auf Rechnung"],
"Компост":["Kompost","Compost","Kompost"],
"т":["t","t","t"],
"Калімагнезія":["Kalimagnezja","Potassium magnesium sulphate","Kalimagnesia"],
"кг":["kg","kg","kg"],
"Біопрепарат для захисту":["Biologiczny środek ochrony","Biological crop protection","Biologisches Pflanzenschutzmittel"],
"л":["l","l","l"],
"Солома для мульчі":["Słoma do ściółkowania","Mulching straw","Mulchstroh"],
"Розсада, 2 ділянка":["Sadzonki, działka 2","Seedlings, plot 2","Setzlinge, Parzelle 2"],
"Мережа магазинів":["Sieć sklepów","Retail chain","Handelskette"],
"Купівля з поля":["Sprzedaż z pola","Farm-gate sale","Verkauf ab Feld"],
"Базар":["Targ","Market","Markt"],
"Переробник":["Zakład przetwórczy","Processor","Verarbeiter"],
"Покупець, Німеччина":["Nabywca, Niemcy","Buyer, Germany","Käufer, Deutschland"],
"Покупець, Польща":["Nabywca, Polska","Buyer, Poland","Käufer, Polen"],
"Покупець, Київ":["Nabywca, Kijów","Buyer, Kyiv","Käufer, Kyjiw"],
"Матеріали на склад":["Materiały do magazynu","Materials for stock","Material fürs Lager"],
"Постачальник добрив":["Dostawca nawozów","Fertiliser supplier","Düngerlieferant"],
"Постачальник захисту":["Dostawca środków ochrony","Crop protection supplier","Pflanzenschutzlieferant"],
"Сусіднє господарство":["Sąsiednie gospodarstwo","Neighbouring farm","Nachbarbetrieb"],
"АЗС":["Stacja paliw","Fuel station","Tankstelle"],
"Енергопостачальник":["Dostawca energii","Energy supplier","Stromversorger"],
"Орендодавці":["Wydzierżawiający","Landowners","Verpächter"],
"Бюджет":["Urząd skarbowy","Tax office","Finanzamt"],
"Постійні працівники":["Stali pracownicy","Permanent staff","Festangestellte"],
"Сума за сезон":["Kwota za sezon","Total for the season","Summe für die Saison"],
"Виробник тари":["Producent opakowań","Packaging maker","Verpackungshersteller"],
"Орган сертифікації":["Jednostka certyfikująca","Certification body","Zertifizierungsstelle"],
"Будмаркет":["Market budowlany","Building supplies store","Baumarkt"],
"Склад для тари":["Magazyn na skrzynki","Crate storage building","Lagerhalle für Kisten"],
"Перевірити укриття після вітру":["Sprawdzić osłony po wietrze","Check covers after the wind","Abdeckungen nach dem Wind prüfen"],
"Оглянути крапельні лінії":["Sprawdzić linie kroplujące","Inspect the drip lines","Tropfleitungen prüfen"],
"Замовити добрива на весну":["Zamówić nawozy na wiosnę","Order fertiliser for spring","Dünger fürs Frühjahr bestellen"],
"Почати обрізку порічки":["Rozpocząć cięcie porzeczki","Start pruning redcurrants","Johannisbeerschnitt beginnen"],
"Санітарна обрізка":["Cięcie sanitarne","Sanitary pruning","Pflegeschnitt"],
"Обрізка малини":["Cięcie malin","Raspberry pruning","Himbeerschnitt"],
"Компост, 40 т":["Kompost, 40 t","Compost, 40 t","Kompost, 40 t"],
"Злити воду із системи":["Spuścić wodę z instalacji","Drain the system","Wasser aus der Anlage ablassen"],
"Власник":["Właściciel","Owner","Inhaber"],
"Адміністратор":["Administrator","Administrator","Administrator"],
"Агроном":["Agronom","Agronomist","Agronom"],
"Бригадир":["Brygadzista","Team leader","Vorarbeiter"],
"Працівник":["Pracownik","Worker","Mitarbeiter"],
"Сидерати":["Nawozy zielone","Green manure","Gründüngung"],
"Відновлення ґрунту після полуниці":["Regeneracja gleby po truskawce","Soil recovery after strawberries","Bodenerholung nach Erdbeeren"],
"Відновлення ґрунту після малини":["Regeneracja gleby po malinie","Soil recovery after raspberries","Bodenerholung nach Himbeeren"],
"Ящик пластиковий, 10 кг":["Skrzynka plastikowa, 10 kg","Plastic crate, 10 kg","Kunststoffkiste, 10 kg"],
"Ящик пластиковий":["Skrzynka plastikowa","Plastic crate","Kunststoffkiste"],
"Лоток, 5 кг":["Tacka, 5 kg","Tray, 5 kg","Steige, 5 kg"],
"Лоток":["Tacka","Tray","Steige"],
"Збирач":["Zbieracz","Picker","Pflücker"],
"Фермер":["Rolnik","Farmer","Landwirt"],
"Порожні":["Puste","Empty","Leer"],
"Зламані":["Uszkodzone","Broken","Beschädigt"],
"Приймальник":["Przyjmujący","Receiver","Annehmer"],
"Комірник":["Magazynier","Storekeeper","Lagerist"],
"Скасувати":["Cofnij","Undo","Rückgängig"],
"приховано":["ukryte","hidden","verborgen"],
"З ягодою, приймання":["Z owocami, skup","With berries, intake","Mit Beeren, Annahme"],
"З ягодою, збір":["Z owocami, zbiór","With berries, harvest","Mit Beeren, Ernte"],
"Видано":["Wydano","Issued","Ausgegeben"],
"Здано":["Zwrócono","Returned","Zurückgegeben"],
"Втрачено":["Utracono","Lost","Verloren"],
"На склад":["Do magazynu","Into stock","Ins Lager"],
"Записів ще немає.":["Brak zapisów.","No records yet.","Noch keine Einträge."],
"Змінити":["Zmień","Edit","Ändern"],
"Видалити":["Usuń","Delete","Löschen"],
"Усе господарство":["Całe gospodarstwo","Whole farm","Gesamter Betrieb"],
"Сезон":["Sezon","Season","Saison"],
"Валюта звіту":["Waluta raportu","Report currency","Berichtswährung"],
"га":["ha","ha","ha"],
"теплиця":["szklarnia","greenhouse","Gewächshaus"],
"зібрано":["zebrano","harvested","geerntet"],
"Зміна цього сезону":["Zmiana w tym sezonie","Changes this season","Wechsel in dieser Saison"],
"Зроблено":["Zrobione","Done","Erledigt"],
"прострочено":["po terminie","overdue","überfällig"],
"сьогодні":["dzisiaj","today","heute"],
"не призначено":["nie przypisano","not assigned","nicht zugewiesen"],
"Коли":["Kiedy","When","Wann"],
"Хто":["Kto","Who","Wer"],
"Дія":["Czynność","Action","Aktion"],
"Запис":["Zapis","Record","Eintrag"],
"Дії":["Opcje","Options","Optionen"],
"порожньо":["puste","empty","leer"],
"Повернути":["Przywróć","Restore","Wiederherstellen"],
"з":["od","from","ab"],
"План сезонів":["Plan sezonów","Season plan","Saisonplan"],
"Раніші сезони":["Wcześniejsze sezony","Earlier seasons","Frühere Saisons"],
"Пізніші сезони":["Późniejsze sezony","Later seasons","Spätere Saisons"],
"Запланувати зміну":["Zaplanuj zmianę","Plan a change","Wechsel planen"],
"Натисніть рік, щоб вибрати цей сезон у всій програмі.":["Kliknij rok, aby wybrać ten sezon w całym programie.","Select a year to use that season throughout the app.","Klicken Sie auf ein Jahr, um diese Saison im ganzen Programm zu wählen."],
"Площа за сезонами, га":["Powierzchnia według sezonów, ha","Area by season, ha","Fläche nach Saison, ha"],
"Культура":["Uprawa","Crop","Kultur"],
"Заплановані зміни":["Zaplanowane zmiany","Planned changes","Geplante Wechsel"],
"Натисніть клітинку, щоб змінити культуру або поставити простій з цього сезону.":["Kliknij komórkę, aby od tego sezonu zmienić uprawę lub ustawić ugór.","Select a cell to change the crop or set fallow from that season.","Klicken Sie auf eine Zelle, um ab dieser Saison die Kultur zu wechseln oder Brache einzutragen."],
"відновлення":["regeneracja","recovery","Erholung"],
"ще не посаджено":["jeszcze nie posadzono","not planted yet","noch nicht gepflanzt"],
"Було":["Było","Before","Vorher"],
"Буде":["Będzie","After","Nachher"],
"Примітка":["Uwagi","Note","Notiz"],
"План на сезон":["Plan na sezon","Plan for season","Plan für Saison"],
"Поля й збір":["Pola i zbiór","Fields and harvest","Felder und Ernte"],
"Мої завдання":["Moje zadania","My tasks","Meine Aufgaben"],
"Умовна схема, не карта. Натисніть на поле, щоб відкрити його журнал.":["Schemat, nie mapa. Kliknij pole, aby otworzyć jego dziennik.","A diagram, not a map. Select a field to open its log.","Schema, keine Karte. Klicken Sie auf ein Feld, um sein Journal zu öffnen."],
"угідь":["pól","of fields","Fläche"],
"зібрано за сезон":["zebrano w sezonie","harvested this season","in der Saison geerntet"],
"продано":["sprzedano","sold","verkauft"],
"витрати без інвестицій":["koszty bez inwestycji","costs without investments","Kosten ohne Investitionen"],
"прибуток":["zysk","profit","Gewinn"],
"Нагадування":["Przypomnienia","Reminders","Erinnerungen"],
"Далі за планом":["Następne w planie","Next in the plan","Als Nächstes geplant"],
"Термінових робіт немає.":["Brak pilnych prac.","Nothing urgent.","Keine dringenden Arbeiten."],
"Нічого не заплановано.":["Nic nie zaplanowano.","Nothing planned.","Nichts geplant."],
"Прибуток з гектара":["Zysk z hektara","Profit per hectare","Gewinn pro Hektar"],
"Додати угіддя":["Dodaj pole","Add a field","Fläche hinzufügen"],
"Назва":["Nazwa","Name","Name"],
"Площа":["Powierzchnia","Area","Fläche"],
"Зібрано":["Zebrano","Harvested","Geerntet"],
"Витрати":["Koszty","Costs","Kosten"],
"За 1 кг":["Za 1 kg","Per 1 kg","Pro 1 kg"],
"Прибуток":["Zysk","Profit","Gewinn"],
"Теплиця.":["Szklarnia.","Greenhouse.","Gewächshaus."],
"з сезону":["od sezonu","from season","ab Saison"],
"посаджено":["posadzono","planted","gepflanzt"],
"Журнал":["Dziennik","Log","Journal"],
"План робіт":["Plan prac","Work plan","Arbeitsplan"],
"Запланувати":["Zaplanuj","Schedule","Planen"],
"Попередній місяць":["Poprzedni miesiąc","Previous month","Voriger Monat"],
"Наступний місяць":["Następny miesiąc","Next month","Nächster Monat"],
"Зробити":["Do zrobienia","To do","Zu erledigen"],
"Пн":["Pn","Mo","Mo"],
"Вт":["Wt","Tu","Di"],
"Ср":["Śr","We","Mi"],
"Чт":["Cz","Th","Do"],
"Пт":["Pt","Fr","Fr"],
"Сб":["So","Sa","Sa"],
"Нд":["Nd","Su","So"],
"Усе зроблено.":["Wszystko zrobione.","All done.","Alles erledigt."],
"Ще нічого.":["Jeszcze nic.","Nothing yet.","Noch nichts."],
"Журнал робіт":["Dziennik prac","Work log","Arbeitsjournal"],
"Записати роботу":["Zapisz pracę","Record work","Arbeit eintragen"],
"Копіювати таблицю":["Kopiuj tabelę","Copy table","Tabelle kopieren"],
"Дата":["Data","Date","Datum"],
"Робота":["Praca","Work","Arbeit"],
"Матеріал":["Materiał","Material","Material"],
"Вартість":["Koszt","Cost","Kosten"],
"дн.":["dni","days","Tage"],
"Органіку не підтверджено":["Brak potwierdzenia dla ekologii","Organic use not confirmed","Bio-Zulassung nicht bestätigt"],
"матеріал":["materiał","material","Material"],
"не виплачено":["nie wypłacono","not paid","nicht ausgezahlt"],
"Збір за працівниками":["Zbiór według pracowników","Harvest by worker","Ernte nach Mitarbeitern"],
"Одним записом":["Jednym zapisem","As one record","Als ein Eintrag"],
"Працівники":["Pracownicy","Workers","Mitarbeiter"],
"Період":["Okres","Period","Zeitraum"],
"Увесь сезон":["Cały sezon","Whole season","Ganze Saison"],
"Тут лише записи з іменами. Збір, внесений одним записом, видно в партіях.":["Tu są tylko zapisy z nazwiskami. Zbiór wpisany jednym zapisem widać w partiach.","Only records with names appear here. Harvest entered as one record is shown under Lots.","Hier stehen nur Einträge mit Namen. Als ein Eintrag erfasste Ernte steht unter Partien."],
"Ящики":["Skrzynki","Crates","Kisten"],
"Вага":["Waga","Weight","Gewicht"],
"На ящик":["Na skrzynkę","Per crate","Pro Kiste"],
"Заробіток":["Zarobek","Earnings","Verdienst"],
"Не виплачено":["Nie wypłacono","Unpaid","Offen"],
"Разом":["Razem","Total","Gesamt"],
"За культурою":["Według uprawy","By crop","Nach Kultur"],
"За призначенням":["Według przeznaczenia","By use","Nach Verwendung"],
"За полем і сортом":["Według pola i odmiany","By field and variety","Nach Feld und Sorte"],
"Партії":["Partie","Lots","Partien"],
"Партія":["Partia","Lot","Partie"],
"Збирачі":["Zbieracze","Pickers","Pflücker"],
"Оплата збору":["Wynagrodzenie za zbiór","Picking pay","Pflücklohn"],
"є невиплачене":["są niewypłacone","some unpaid","teilweise offen"],
"Відкрити":["Otwórz","Open","Öffnen"],
"Приймання від фермерів":["Skup od rolników","Intake from farmers","Annahme von Landwirten"],
"Прийняти товар":["Przyjmij towar","Receive goods","Ware annehmen"],
"прийнято":["przyjęto","received","angenommen"],
"ящиків":["skrzynek","crates","Kisten"],
"Фермери":["Rolnicy","Farmers","Landwirte"],
"Журнал приймання":["Dziennik skupu","Intake log","Annahmejournal"],
"на суму":["na kwotę","total value","Gesamtwert"],
"ще не виплачено":["jeszcze nie wypłacono","still unpaid","noch offen"],
"Винні ми":["Do zapłaty","We owe","Wir schulden"],
"Ціни приймання, грн за кг":["Ceny skupu, UAH za kg","Intake prices, UAH per kg","Annahmepreise, UAH pro kg"],
"Ціна сама підставляється в новий запис, там її можна змінити. Старі записи залишаються зі своєю ціною.":["Cena sama wstawia się do nowego zapisu i można ją tam zmienić. Stare zapisy zachowują swoją cenę.","The price fills in on new records, where you can change it. Old records keep their own price.","Der Preis wird in neue Einträge übernommen und lässt sich dort ändern. Alte Einträge behalten ihren Preis."],
"клас":["klasa","grade","Klasse"],
"Ягода":["Owoce","Berries","Beeren"],
"Клас":["Klasa","Grade","Klasse"],
"Ціна":["Cena","Price","Preis"],
"Сума":["Kwota","Amount","Betrag"],
"Тара для збору":["Skrzynki do zbioru","Harvest crates","Erntekisten"],
"Видати тару":["Wydaj skrzynki","Issue crates","Kisten ausgeben"],
"Прийняти тару":["Przyjmij zwrot","Take crates back","Kisten zurücknehmen"],
"Додати вид тари":["Dodaj rodzaj skrzynek","Add a crate type","Kistenart hinzufügen"],
"У кого наша тара":["Kto ma nasze skrzynki","Who has our crates","Wer unsere Kisten hat"],
"Видача і повернення":["Wydania i zwroty","Issues and returns","Ausgabe und Rückgabe"],
"Ящики, здані з ягодою у зборі чи прийманні, додаються сюди самі.":["Skrzynki oddane z owocami przy zbiorze lub skupie dodają się tu same.","Crates returned with berries at harvest or intake are added here automatically.","Kisten, die bei Ernte oder Annahme mit Beeren zurückkommen, werden hier automatisch erfasst."],
"Вид тари":["Rodzaj skrzynek","Crate type","Kistenart"],
"Усього":["Łącznie","Total","Gesamt"],
"На складі":["W magazynie","In stock","Im Lager"],
"На руках":["Wydane","Out","Ausgegeben"],
"Поповнити":["Uzupełnij","Add stock","Auffüllen"],
"Людина":["Osoba","Person","Person"],
"Не здано":["Nie zwrócono","Not returned","Nicht zurück"],
"Остання видача":["Ostatnie wydanie","Last issued","Letzte Ausgabe"],
"здано на":["zwrócono o","returned","zurückgegeben:"],
"більше":["więcej","more than issued","zu viel"],
"Прийняти":["Przyjmij","Take back","Zurücknehmen"],
"Кількість":["Ilość","Quantity","Menge"],
"Відкрити запис":["Otwórz zapis","Open record","Eintrag öffnen"],
"Ім’я":["Imię","Name","Name"],
"Телефон":["Telefon","Phone","Telefon"],
"Здано ягоди":["Oddane owoce","Berries delivered","Abgegebene Beeren"],
"Не здано тари":["Niezwrócone skrzynki","Crates not returned","Kisten nicht zurück"],
"До виплати":["Do wypłaty","To pay","Auszuzahlen"],
"Картка":["Karta","Card","Karte"],
"Додати людину":["Dodaj osobę","Add a person","Person hinzufügen"],
"Фермери, які здають ягоду":["Rolnicy oddający owoce","Farmers delivering berries","Landwirte, die Beeren liefern"],
"Історія змін":["Historia zmian","Change history","Änderungsverlauf"],
"Хто, коли і що змінив. Видалений запис можна повернути.":["Kto, kiedy i co zmienił. Usunięty zapis można przywrócić.","Who changed what and when. Deleted records can be restored.","Wer wann was geändert hat. Gelöschte Einträge lassen sich wiederherstellen."],
"Суми приховані для цієї посади.":["Kwoty są ukryte dla tego stanowiska.","Amounts are hidden for this role.","Beträge sind für diese Rolle verborgen."],
"Продаж":["Sprzedaż","Sale","Verkauf"],
"Витрата":["Wydatek","Expense","Ausgabe"],
"витрачено на сезон":["koszty sezonu","season costs","Saisonkosten"],
"інвестиції, окремо":["inwestycje, osobno","investments, separate","Investitionen, separat"],
"Рух грошей за сезон":["Przepływ pieniędzy w sezonie","Cash flow this season","Geldfluss der Saison"],
"Сюди входять інвестиції й закупівлі на склад. Прибуток рахує лише використані матеріали, навіть якщо фактуру ще не оплачено.":["Obejmuje inwestycje i zakupy do magazynu. Zysk uwzględnia tylko zużyte materiały, nawet jeśli faktura nie jest jeszcze opłacona.","This includes investments and stock purchases. Profit counts only the materials used, even if the invoice is not yet paid.","Enthält Investitionen und Lagerkäufe. Der Gewinn berücksichtigt nur verbrauchtes Material, auch wenn die Rechnung noch offen ist."],
"Залишки":["Salda","Balances","Salden"],
"Де":["Gdzie","Where","Wo"],
"Неоплачені рахунки":["Nieopłacone faktury","Unpaid invoices","Offene Rechnungen"],
"Не виплачено за роботи й збір":["Niewypłacone za prace i zbiór","Unpaid for work and harvest","Offen für Arbeiten und Ernte"],
"Винні фермерам за ягоду":["Do zapłaty rolnikom za owoce","Owed to farmers for berries","Landwirten für Beeren geschuldet"],
"Результат за полями":["Wynik według pól","Result by field","Ergebnis nach Feld"],
"Загальні витрати ділити":["Koszty ogólne dziel","Split general costs","Gemeinkosten verteilen"],
"Виручка культури ділиться між її полями та закупленою ягодою за вагою, якщо в продажу не вказано поле.":["Przychód z uprawy dzieli się wagowo między jej pola i skupione owoce, jeśli przy sprzedaży nie wskazano pola.","A crop’s revenue is split by weight between its fields and bought-in berries unless the sale names a field.","Der Erlös einer Kultur wird nach Gewicht auf ihre Felder und zugekaufte Beeren verteilt, wenn beim Verkauf kein Feld angegeben ist."],
"Загальні витрати":["Koszty ogólne","General costs","Gemeinkosten"],
"Операції":["Operacje","Transactions","Buchungen"],
"Надійшло":["Wpłynęło","Received","Eingegangen"],
"Виплачено":["Wypłacono","Paid out","Ausgezahlt"],
"Різниця":["Różnica","Difference","Differenz"],
"Готівка":["Gotówka","Cash","Bar"],
"Рахунок":["Konto","Bank account","Konto"],
"Строк":["Termin","Due","Fällig"],
"Контрагент":["Kontrahent","Partner","Partner"],
"Документ":["Dokument","Document","Beleg"],
"не вказано":["nie podano","not set","nicht angegeben"],
"винні нам":["są nam winni","owed to us","schuldet uns"],
"винні ми":["jesteśmy winni","we owe","wir schulden"],
"Оплачено":["Opłacone","Paid","Bezahlt"],
"за площею":["według powierzchni","by area","nach Fläche"],
"за виручкою":["według przychodu","by revenue","nach Erlös"],
"не ділити":["nie dziel","do not split","nicht verteilen"],
"Виручка":["Przychód","Revenue","Erlös"],
"Прямі":["Bezpośrednie","Direct","Direkt"],
"Загальні":["Ogólne","General","Allgemein"],
"Собівартість кг":["Koszt własny kg","Cost per kg","Kosten pro kg"],
"Закуплено у фермерів":["Kupione od rolników","Bought from farmers","Von Landwirten gekauft"],
"Операція":["Operacja","Transaction","Buchung"],
"Оплата":["Płatność","Payment","Zahlung"],
"Інвестиція":["Inwestycja","Investment","Investition"],
"очікує":["oczekuje","pending","ausstehend"],
"курс":["kurs","rate","Kurs"],
"Додати матеріал":["Dodaj materiał","Add material","Material hinzufügen"],
"Записати закупівлю":["Zapisz zakup","Record a purchase","Einkauf eintragen"],
"Матеріал списується, коли його вказують у роботі. Якщо дозвіл для органіки не підтверджено, програма попереджає перед записом. Статуси тут є прикладом: дозвіл перевіряє орган сертифікації.":["Materiał jest odejmowany, gdy wpisze się go przy pracy. Jeśli dopuszczenie do produkcji ekologicznej nie jest potwierdzone, program ostrzega przed zapisem. Statusy są przykładowe: dopuszczenie sprawdza jednostka certyfikująca.","Stock goes down when a material is entered in a work record. If organic approval is not confirmed, the app warns before saving. The statuses here are examples: the certification body checks approval.","Material wird abgebucht, sobald es bei einer Arbeit angegeben wird. Ist die Bio-Zulassung nicht bestätigt, warnt das Programm vor dem Speichern. Die Angaben sind Beispiele: Die Zulassung prüft die Zertifizierungsstelle."],
"Залишок":["Stan","Balance","Bestand"],
"Середня ціна":["Średnia cena","Average price","Durchschnittspreis"],
"Органічне виробництво":["Produkcja ekologiczna","Organic production","Bio-Produktion"],
"Дозвіл підтверджено":["Dopuszczenie potwierdzone","Approval confirmed","Zulassung bestätigt"],
"Дозвіл не підтверджено":["Dopuszczenie niepotwierdzone","Approval not confirmed","Zulassung nicht bestätigt"],
"Немає":["Brak","None","Keine"],
"Бачить":["Widzi","Can view","Sieht"],
"Змінює":["Zmienia","Can edit","Bearbeitet"],
"Назву посади можна вписати будь-яку. Перевірте результат через «Дивитись як» угорі. Доступ до сум і фінансів видає лише власник.":["Nazwa stanowiska może być dowolna. Efekt sprawdzisz przez „Zobacz jako” u góry. Dostęp do kwot i finansów nadaje tylko właściciel.","You can enter any job title. Check the result with “View as” at the top. Only an owner can grant access to amounts and finance.","Die Stellenbezeichnung ist frei wählbar. Prüfen Sie das Ergebnis oben über „Ansicht als“. Zugriff auf Beträge und Finanzen vergibt nur der Inhaber."],
"Модулі господарства":["Moduły gospodarstwa","Farm modules","Module des Betriebs"],
"Курс для нових записів":["Kurs dla nowych zapisów","Rate for new records","Kurs für neue Einträge"],
"EUR, грн":["EUR, UAH","EUR, UAH","EUR, UAH"],
"PLN, грн":["PLN, UAH","PLN, UAH","PLN, UAH"],
"Старі операції зберігають свій курс.":["Stare operacje zachowują swój kurs.","Old transactions keep their own rate.","Alte Buchungen behalten ihren Kurs."],
"Дані прототипу":["Dane prototypu","Prototype data","Daten des Prototyps"],
"Повернути приклад":["Przywróć przykład","Restore the example","Beispiel wiederherstellen"],
"Почати з порожнього":["Zacznij od zera","Start empty","Leer beginnen"],
"Повний доступ":["Pełny dostęp","Full access","Voller Zugriff"],
"Перейменувати":["Zmień nazwę","Rename","Umbenennen"],
"Бачить суми":["Widzi kwoty","Sees amounts","Sieht Beträge"],
"Лише свої завдання":["Tylko własne zadania","Own tasks only","Nur eigene Aufgaben"],
"Поля":["Pola","Fields","Felder"],
"Збір врожаю":["Zbiór plonów","Harvest","Ernte"],
"Теплиці й овочі":["Szklarnie i warzywa","Greenhouses and vegetables","Gewächshäuser und Gemüse"],
"Огляд":["Przegląd","Overview","Übersicht"],
"Збір одним записом":["Zbiór jednym zapisem","Harvest as one record","Ernte als ein Eintrag"],
"Приймання від фермера":["Skup od rolnika","Intake from a farmer","Annahme vom Landwirt"],
"Видачу або повернення тари":["Wydanie lub zwrot skrzynek","Crate issue or return","Kistenausgabe oder -rückgabe"],
"Роботу":["Pracę","Work","Arbeit"],
"Витрату":["Wydatek","Expense","Ausgabe"],
"Закупівлю на склад":["Zakup do magazynu","Stock purchase","Lagereinkauf"],
"Завдання в план":["Zadanie do planu","Task for the plan","Aufgabe für den Plan"],
"Переказ на рахунок":["Przelew na konto","Bank transfer","Überweisung"],
"Валюта":["Waluta","Currency","Währung"],
"Уже оплачено":["Już opłacone","Already paid","Bereits bezahlt"],
"Без класу":["Bez klasy","No grade","Ohne Klasse"],
"Якість":["Jakość","Quality","Qualität"],
"Призначення":["Przeznaczenie","Use","Verwendung"],
"На переробку":["Do przetwórstwa","For processing","Zur Verarbeitung"],
"Брак":["Odrzut","Rejected","Ausschuss"],
"Наша тара":["Nasze skrzynki","Our crates","Unsere Kisten"],
"Не рахувати":["Nie licz","Do not count","Nicht zählen"],
"Ставка збору, грн":["Stawka za zbiór, UAH","Picking rate, UAH","Pflücksatz, UAH"],
"Платити за":["Płać za","Pay per","Bezahlen pro"],
"кілограм":["kilogram","kilogram","Kilogramm"],
"ящик":["skrzynkę","crate","Kiste"],
"Уже виплачено":["Już wypłacono","Already paid out","Bereits ausgezahlt"],
"Вид роботи":["Rodzaj pracy","Type of work","Art der Arbeit"],
"Скільки людей":["Ile osób","Number of people","Anzahl Personen"],
"Скільки днів":["Ile dni","Number of days","Anzahl Tage"],
"Без матеріалу":["Bez materiału","No material","Ohne Material"],
"органіку не підтверджено)":["brak potwierdzenia dla ekologii)","organic use not confirmed)","Bio nicht bestätigt)"],
"Кількість матеріалу":["Ilość materiału","Material quantity","Materialmenge"],
"Працівник (порожньо = усі разом)":["Pracownik (puste = wszyscy razem)","Worker (empty = everyone together)","Mitarbeiter (leer = alle zusammen)"],
"Скільки збирачів":["Ilu zbieraczy","Number of pickers","Anzahl Pflücker"],
"Кількість ящиків":["Liczba skrzynek","Number of crates","Anzahl Kisten"],
"Вага, кг":["Waga, kg","Weight, kg","Gewicht, kg"],
"Час":["Godzina","Time","Uhrzeit"],
"Фермер (нове ім’я додасться саме)":["Rolnik (nowe nazwisko doda się samo)","Farmer (new names are added automatically)","Landwirt (neue Namen werden automatisch angelegt)"],
"Сорт, якщо потрібно":["Odmiana, jeśli potrzeba","Variety, if needed","Sorte, falls nötig"],
"Чиї ящики":["Czyje skrzynki","Whose crates","Wessen Kisten"],
"Тара фермера":["Skrzynki rolnika","Farmer’s crates","Kisten des Landwirts"],
"Наші":["Nasze","Ours","Unsere"],
"Ціна за 1 кг":["Cena za 1 kg","Price per kg","Preis pro kg"],
"Рух тари":["Ruch skrzynek","Crate movement","Kistenbewegung"],
"Видано людині":["Wydano osobie","Issued to a person","An Person ausgegeben"],
"Здано на склад":["Zwrócono do magazynu","Returned to stock","Ins Lager zurückgegeben"],
"Втрачено або зламано":["Zgubione lub uszkodzone","Lost or broken","Verloren oder beschädigt"],
"Нова тара на склад":["Nowe skrzynki do magazynu","New crates into stock","Neue Kisten ins Lager"],
"Кому або від кого":["Komu lub od kogo","To or from whom","An wen oder von wem"],
"Зміна на полі":["Zmiana na polu","Field change","Wechsel auf dem Feld"],
"Починаючи з сезону":["Począwszy od sezonu","Starting from season","Ab Saison"],
"Що буде":["Co będzie","What comes next","Was folgt"],
"Простій, відновлення ґрунту":["Ugór, regeneracja gleby","Fallow, soil recovery","Brache, Bodenerholung"],
"Сорт або сидерат":["Odmiana lub nawóz zielony","Variety or green manure","Sorte oder Gründüngung"],
"Нагадати про підготовку (дата)":["Przypomnij o przygotowaniu (data)","Remind me to prepare (date)","An Vorbereitung erinnern (Datum)"],
"Ім’я та прізвище":["Imię i nazwisko","Full name","Vor- und Nachname"],
"Хто це":["Kto to","Who is this","Wer ist das"],
"Фермер, який здає ягоду":["Rolnik oddający owoce","Farmer delivering berries","Landwirt, der Beeren liefert"],
"Покупець":["Nabywca","Buyer","Käufer"],
"Не вказувати":["Nie podawaj","Not specified","Nicht angeben"],
"За фактурою":["Na fakturę","By invoice","Auf Rechnung"],
"Готівкою":["Gotówką","In cash","Bar"],
"Номер фактури":["Numer faktury","Invoice number","Rechnungsnummer"],
"Оплатити до":["Zapłacić do","Pay by","Zahlbar bis"],
"Категорія":["Kategoria","Category","Kategorie"],
"Кому":["Komu","Paid to","Empfänger"],
"Куди віднести":["Przypisz do","Assign to","Zuordnen zu"],
"Номер рахунку":["Numer faktury","Invoice number","Rechnungsnummer"],
"Інвестиція (будівництво, техніка, саджанці)":["Inwestycja (budowa, maszyny, sadzonki)","Investment (construction, machinery, plants)","Investition (Bau, Maschinen, Pflanzgut)"],
"Закупівля на склад":["Zakup do magazynu","Stock purchase","Lagereinkauf"],
"Постачальник":["Dostawca","Supplier","Lieferant"],
"Завдання":["Zadanie","Task","Aufgabe"],
"Відповідальний":["Odpowiedzialny","Responsible","Verantwortlich"],
"Що зробити":["Co zrobić","What to do","Was ist zu tun"],
"Нагадати за, днів":["Przypomnij wcześniej, dni","Remind in advance, days","Vorher erinnern, Tage"],
"Повторювати":["Powtarzaj","Repeat","Wiederholen"],
"Ні":["Nie","No","Nein"],
"Щодня":["Codziennie","Daily","Täglich"],
"Кожні 3 дні":["Co 3 dni","Every 3 days","Alle 3 Tage"],
"Щотижня":["Co tydzień","Weekly","Wöchentlich"],
"Кожні 2 тижні":["Co 2 tygodnie","Every 2 weeks","Alle 2 Wochen"],
"Тип":["Typ","Type","Typ"],
"Теплиця":["Szklarnia","Greenhouse","Gewächshaus"],
"Площа, га":["Powierzchnia, ha","Area, ha","Fläche, ha"],
"Початкова культура":["Początkowa uprawa","Initial crop","Anfängliche Kultur"],
"Початковий сорт":["Początkowa odmiana","Initial variety","Anfängliche Sorte"],
"Рік посадки":["Rok posadzenia","Year planted","Pflanzjahr"],
"Цикл вирощування (для теплиці)":["Cykl uprawy (dla szklarni)","Growing cycle (for greenhouse)","Anbauzyklus (für Gewächshaus)"],
"Одиниця":["Jednostka","Unit","Einheit"],
"шт":["szt.","pcs","Stk."],
"Дозвіл для органіки підтверджено":["Dopuszczenie ekologiczne potwierdzone","Organic approval confirmed","Bio-Zulassung bestätigt"],
"Доступ для людини":["Dostęp dla osoby","Access for a person","Zugriff für eine Person"],
"Посада (будь-яка)":["Stanowisko (dowolne)","Job title (any)","Stelle (beliebig)"],
"Власник: повний доступ до всього":["Właściciel: pełny dostęp do wszystkiego","Owner: full access to everything","Inhaber: voller Zugriff auf alles"],
"Зберегти":["Zapisz","Save","Speichern"],
"Закрити":["Zamknij","Close","Schließen"],
"Історія запису":["Historia zapisu","Record history","Verlauf des Eintrags"],
"Новий працівник":["Nowy pracownik","New worker","Neuer Mitarbeiter"],
"ящ.":["skrz.","crates","Kisten"],
"до оплати":["do zapłaty","to pay","zu zahlen"],
"має":["ma","has","hat"],
"На складі менше тари, ніж ви видаєте.":["W magazynie jest mniej skrzynek, niż wydajesz.","There are fewer crates in stock than you are issuing.","Im Lager sind weniger Kisten, als Sie ausgeben."],
"Здають більше, ніж було видано.":["Zwrot jest większy niż wydanie.","More is being returned than was issued.","Es wird mehr zurückgegeben, als ausgegeben wurde."],
"У сезоні":["W sezonie","In season","In Saison"],
"на полі":["na polu jest","the field has","steht auf dem Feld"],
"Нове діятиме, доки ви не заплануєте наступну зміну.":["Nowe ustawienie obowiązuje do następnej zaplanowanej zmiany.","The new setting applies until you plan the next change.","Die neue Angabe gilt, bis Sie den nächsten Wechsel planen."],
"У цьому сезоні поле заплановано як простій.":["W tym sezonie pole jest zaplanowane jako ugór.","This field is planned as fallow this season.","Dieses Feld ist in dieser Saison als Brache geplant."],
"од.":["szt.","pcs","Stk."],
"так":["tak","yes","ja"],
"ні":["nie","no","nein"],
"збир.":["zbier.","pickers","Pflücker"],
"шт.":["szt.","pcs","Stk."],
"тари не здано":["skrzynek do zwrotu","crates not returned","Kisten nicht zurück"],
"здано ягоди за весь час":["oddanych owoców łącznie","berries delivered in total","Beeren insgesamt abgegeben"],
"до виплати":["do wypłaty","to pay","auszuzahlen"],
"Позначити все виплаченим":["Oznacz wszystko jako wypłacone","Mark all as paid","Alles als ausgezahlt markieren"],
"Що":["Co","What","Was"],
"Скільки":["Ile","How much","Wie viel"],
"Для":["Dla","For","Für"],
"не підтверджено дозвіл в органічному виробництві. Перевірте перед використанням.":["brak potwierdzonego dopuszczenia w produkcji ekologicznej. Sprawdź przed użyciem.","organic approval is not confirmed. Check before use.","ist die Bio-Zulassung nicht bestätigt. Vor dem Einsatz prüfen."],
"На складі менше, ніж ви списуєте.":["W magazynie jest mniej, niż zużywasz.","There is less in stock than you are using.","Im Lager ist weniger, als Sie verbrauchen."],
"Вкажіть кількість більше нуля.":["Podaj ilość większą od zera.","Enter a quantity above zero.","Geben Sie eine Menge über null ein."],
"Вкажіть, кому видано або хто здав.":["Podaj, komu wydano lub kto zwrócił.","Enter who received or returned the crates.","Geben Sie an, wer die Kisten erhalten oder zurückgegeben hat."],
"Вкажіть вагу більше нуля.":["Podaj wagę większą od zera.","Enter a weight above zero.","Geben Sie ein Gewicht über null ein."],
"Вкажіть культуру або виберіть простій.":["Podaj uprawę lub wybierz ugór.","Enter a crop or choose fallow.","Geben Sie eine Kultur ein oder wählen Sie Brache."],
"На цей сезон для поля вже є зміна. Відкрийте її в таблиці.":["Dla tego pola jest już zmiana w tym sezonie. Otwórz ją w tabeli.","This field already has a change for that season. Open it in the table.","Für dieses Feld gibt es in dieser Saison schon einen Wechsel. Öffnen Sie ihn in der Tabelle."],
"Впишіть ящики й вагу хоча б одному працівнику.":["Wpisz skrzynki i wagę przynajmniej dla jednego pracownika.","Enter crates and weight for at least one worker.","Tragen Sie Kisten und Gewicht für mindestens einen Mitarbeiter ein."],
"У кожному заповненому рядку потрібні ім’я та вага.":["Każdy wypełniony wiersz wymaga nazwiska i wagi.","Every filled row needs a name and a weight.","Jede ausgefüllte Zeile braucht Namen und Gewicht."],
"Збережено.":["Zapisano.","Saved.","Gespeichert."],
"Підготувати поле до сезону":["Przygotować pole na sezon","Prepare the field for season","Feld vorbereiten für Saison"],
"Змінено":["Zmieniono","Edited","Geändert"],
"Створено":["Utworzono","Created","Erstellt"],
"простій з сезону":["ugór od sezonu","fallow from season","Brache ab Saison"],
"Далі":["Dalej","Next","Danach"],
"т/га":["t/ha","t/ha","t/ha"],
"витрати":["koszty","costs","Kosten"],
"собівартість 1 кг":["koszt własny 1 kg","cost per kg","Kosten pro kg"],
"Записати збір":["Zapisz zbiór","Record harvest","Ernte eintragen"],
"Що зроблено":["Co zrobiono","What was done","Was wurde gemacht"],
"Обсяг":["Zakres","Amount","Umfang"],
"Людей":["Osoby","People","Personen"],
"Днів":["Dni","Days","Tage"],
"Сорт":["Odmiana","Variety","Sorte"],
"Кг":["Kg","Kg","Kg"],
"Збирачів":["Zbieracze","Pickers","Pflücker"],
"Оплата, грн":["Płatność, UAH","Payment, UAH","Zahlung, UAH"],
"Курс":["Kurs","Rate","Kurs"],
"Дохід":["Przychód","Income","Einnahme"],
"Скопійовано. Вставте в Excel або Google Таблиці.":["Skopiowano. Wklej do Excela lub Arkuszy Google.","Copied. Paste into Excel or Google Sheets.","Kopiert. In Excel oder Google Tabellen einfügen."],
"Браузер не дозволив копіювання.":["Przeglądarka nie pozwoliła na kopiowanie.","The browser did not allow copying.","Der Browser hat das Kopieren nicht erlaubt."],
"Повернуто.":["Przywrócono.","Restored.","Wiederhergestellt."],
"Повернуто запис":["Przywrócono zapis","Record restored","Eintrag wiederhergestellt"],
"Позначено як виплачене.":["Oznaczono jako wypłacone.","Marked as paid out.","Als ausgezahlt markiert."],
"Позначено як оплачене.":["Oznaczono jako opłacone.","Marked as paid.","Als bezahlt markiert."],
"Видалити не можна: є пов’язані записи.":["Nie można usunąć: są powiązane zapisy.","Cannot delete: there are linked records.","Löschen nicht möglich: Es gibt verknüpfte Einträge."],
"Видалено.":["Usunięto.","Deleted.","Gelöscht."],
"Видалено запис":["Usunięto zapis","Record deleted","Eintrag gelöscht"],
"Останню дію скасовано":["Cofnięto ostatnią czynność","Last action undone","Letzte Aktion rückgängig gemacht"],
"Приклад повернуто.":["Przywrócono przykład.","Example restored.","Beispiel wiederhergestellt."],
"Дані очищено.":["Dane wyczyszczono.","Data cleared.","Daten gelöscht."],
"Що записати?":["Co zapisać?","What do you want to record?","Was möchten Sie eintragen?"],
"Ціну змінено.":["Zmieniono cenę.","Price changed.","Preis geändert."],
"Змінено ціну приймання":["Zmieniono cenę skupu","Intake price changed","Annahmepreis geändert"],
"Зроблено.":["Zrobione.","Done.","Erledigt."],
"Повернуто в план.":["Przywrócono do planu.","Moved back to the plan.","Zurück in den Plan verschoben."],
"Записати витрати":["Zapisz koszty","Record costs","Kosten eintragen"],
"Завдання зроблено":["Zadanie wykonane","Task done","Aufgabe erledigt"],
"Завдання повернуто в план":["Zadanie przywrócono do planu","Task moved back to the plan","Aufgabe zurück in den Plan verschoben"],
"Доступ змінено.":["Zmieniono dostęp.","Access changed.","Zugriff geändert."],
"Змінено доступ":["Zmieniono dostęp","Access changed","Zugriff geändert"],
"Курс змінено.":["Zmieniono kurs.","Rate changed.","Kurs geändert."],
"приклад":["przykład","example","Beispiel"],
"Цикл 1, лютий–липень":["Cykl 1, luty–lipiec","Cycle 1, February–July","Zyklus 1, Februar–Juli"],
"Модулі змінено.":["Zmieniono moduły.","Modules changed.","Module geändert."],
"Облік господарства":["Ewidencja gospodarstwa","Farm records","Betriebsübersicht"],
"Дивитись як":["Zobacz jako","View as","Ansicht als"],
"Прототип. Поля, сорти, обсяги, ціни й курси – приклад. Записи зберігаються лише в цьому браузері.":["Prototyp. Pola, odmiany, ilości, ceny i kursy są przykładowe. Zapisy są przechowywane tylko w tej przeglądarce.","Prototype. Fields, varieties, quantities, prices and rates are examples. Records are saved only in this browser.","Prototyp. Felder, Sorten, Mengen, Preise und Kurse sind Beispiele. Einträge werden nur in diesem Browser gespeichert."],
"+ Записати":["+ Zapisz","+ Record","+ Eintragen"]
};
const LOC={uk:'uk-UA',pl:'pl-PL',en:'en-GB',de:'de-DE'},IX={pl:0,en:1,de:2},CROPS=['Полуниця','Малина','Лохина','Порічка','Обліпиха','Томат','Огірок','Перець'];
let L='uk';try{L=localStorage.getItem('zy-lang')||'uk'}catch(e){}if(!LOC[L])L='uk';
const own=k=>Object.prototype.hasOwnProperty.call(TR,k)?TR[k][IX[L]]:undefined;
// $t translates a known text and leaves anything the user typed as it is
function $t(x){if(L=='uk'||typeof x!='string'||!x)return x;let v=own(x)??own(x[0].toUpperCase()+x.slice(1)),m;if(v!==undefined)return v;
 if((m=x.match(/^(.+) (\d+|[ABC])$/))&&(v=own(m[1]))!==undefined)return v+' '+m[2];
 if((m=x.match(/^([\d\s.,]+)\s(\D+)$/))&&(v=own(m[2]))!==undefined)return m[1]+' '+v;return x}
const TL=x=>typeof x=='string'&&L!='uk'?($t(x)!==x?$t(x):x.split(/(, |: |; )/).map($t).join('')):x;
const uncrop=v=>{const q=v.trim().toLowerCase();return CROPS.find(c=>[c,...TR[c]].some(n=>n.toLowerCase()==q))||v.trim()};
const nth=n=>({uk:n+'-й рік',pl:n+'. rok',en:'Year '+n,de:n+'. Jahr'})[L];

const $=s=>document.querySelector(s),esc=x=>ea($t(x)),ea=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date()),plus=(n,b=today())=>{const[y,m,d]=b.split('-').map(Number);return iso(new Date(y,m-1,d+n))};
const fd=s=>s?s.split('-').reverse().join('.'):'',uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const num=(x,d=0)=>Number(x||0).toLocaleString(LOC[L],{maximumFractionDigits:d});
const SY={get UAH(){return $t('грн')},PLN:'zł',EUR:'€'},COL={Полуниця:'#cf2636',Малина:'#a3154c',Лохина:'#3c4da0',Порічка:'#7d1a2a',Обліпиха:'#a85f00',Простій:'#66684f'};
const col=c=>COL[c]||'#3a7038';
const WT=['Оранка','Висадка','Посів','Полив','Удобрення','Оприскування','Обрізка','Прополювання','Мульчування','Ремонт','Інше'];
const OUT=['Паливо','Електроенергія','Оренда','Податки','Заробітна плата','Будівельні матеріали','Тара й пакування','Сертифікація','Ремонт техніки','Інше'];
const MODS={fields:'Угіддя',plan:'План',works:'Роботи',harvest:'Збір',fin:'Фінанси',stock:'Склад',access:'Доступи',intake:'Приймання',crates:'Тара',people:'Люди',log:'Історія',rot:'Сезони'},REST='Простій';

function seed(){
 const F=[['f1','Поле 1','Полуниця','Румба',5,2024,'2026-06-02',7,4,35000,14],['f2','Поле 2','Полуниця','Мальвіна',3,2025,'2026-06-18',6,4,18000,14],['f3','Поле 3','Малина','Полка',9,2021,'2026-07-20',12,6,54000,26],['f4','Поле 4','Малина','Полана',7,2020,'2026-07-25',10,6,38500,26],['f5','Поле 5','Лохина','Дюк',6,2019,'2026-06-29',5,7,24000,24],['f6','Поле 6','Лохина','Блюкроп',5,2019,'2026-07-20',5,7,21000,24],['f7','Поле 7','Порічка','Роветта',7,2020,'2026-07-10',4,4,31500,11],['f8','Поле 8','Обліпиха','Чуйська',6,2018,'2026-08-25',4,5,15000,18]];
 const harvest=[];F.forEach(f=>{const n=f[7],w=[...Array(n)].map((_,i)=>1+Math.sin(Math.PI*(i+.5)/n)*2),t=w.reduce((a,b)=>a+b);let left=f[9];w.forEach((x,i)=>{const kg=i==n-1?left:Math.round(f[9]*x/t/10)*10;left-=kg;harvest.push({id:f[0]+'h'+i,date:plus(i*f[8],f[6]),field:f[0],kg,grade:i%3==2?'На заморозку':'Свіжа',people:Math.max(6,Math.round(kg/75)),rate:f[10],paid:true})})});
 const W=(date,field,type,people,days,amount,mat='',qty=0,note='')=>({id:uid(),date,field,type,people,days,amount,cur:'UAH',rate:1,pay:'cash',paid:true,mat,qty,note});
 const T=(date,kind,cat,amount,cur,pay,paid,who,x={})=>({id:uid(),date,kind,cat,amount,cur,rate:{UAH:1,PLN:11.8,EUR:50}[cur],pay,paid,who,...x});
 const S=(date,crop,kg,price,cur,pay,paid,who,doc='',due='')=>T(date,'in',pay=='cash'?'Продаж готівкою':'Продаж за фактурою',Math.round(kg*price),cur,pay,paid,who,{crop,kg,doc,due});
 return{v:1,mods:{harvest:1,fin:1,stock:1,gh:0},rates:{UAH:1,PLN:11.8,EUR:50},cur:'UAH',alloc:'area',open:{cash:{UAH:400000,PLN:0,EUR:0},inv:{UAH:3800000,PLN:0,EUR:0}},
 fields:F.map(f=>({id:f[0],name:f[1],crop:f[2],sort:f[3],area:f[4],year:f[5],kind:'field',cycle:''})),harvest,
 mats:[{id:'m1',name:'Компост',unit:'т',org:true},{id:'m2',name:'Калімагнезія',unit:'кг',org:true},{id:'m3',name:'Біопрепарат для захисту',unit:'л',org:true},{id:'m4',name:'Солома для мульчі',unit:'т',org:false}],
 works:[W('2026-03-18','f3','Обрізка',14,6,58000),W('2026-03-25','f4','Обрізка',12,5,42000),W('2026-03-10','f5','Обрізка',10,6,45000),W('2026-03-14','f6','Обрізка',10,5,37500),W('2026-04-08','f7','Обрізка',8,4,24000),W('2026-04-12','f3','Удобрення',4,2,6400,'m1',40),W('2026-04-14','f4','Удобрення',4,2,6400,'m1',30),W('2026-04-20','f5','Удобрення',3,1,2400,'m2',900),W('2026-04-20','f6','Удобрення',3,1,2400,'m2',750),W('2026-04-28','f2','Висадка',20,3,20000,'',0,'Розсада, 2 ділянка'),W('2026-05-12','f1','Мульчування',12,3,21600,'m4',18),W('2026-05-15','f3','Оприскування',2,1,1800,'m3',36),W('2026-05-16','f4','Оприскування',2,1,1800,'m3',28),W('2026-05-26','f7','Прополювання',15,3,31500),W('2026-06-05','f8','Прополювання',10,3,21000),W('2026-06-22','f5','Полив',2,10,14000),W('2026-06-22','f6','Полив',2,10,14000),W('2026-10-14','f8','Обрізка',8,5,28000),W('2026-10-28','f1','Прополювання',14,2,19600)],
 tx:[S('2026-06-14','Полуниця',28000,62,'UAH','inv',true,'Мережа магазинів','ФГ-041','2026-06-28'),S('2026-06-16','Полуниця',9000,70,'UAH','cash',true,'Купівля з поля'),S('2026-06-20','Полуниця',4500,85,'UAH','cash',true,'Базар'),S('2026-07-02','Полуниця',10500,60,'UAH','inv',true,'Переробник','ФГ-047','2026-07-16'),
 S('2026-08-14','Малина',40000,2.1,'EUR','inv',true,'Покупець, Німеччина','ФГ-058','2026-09-13'),S('2026-08-30','Малина',14000,9.2,'PLN','inv',true,'Покупець, Польща','ФГ-061','2026-09-29'),S('2026-09-18','Малина',36000,98,'UAH','inv',false,'Переробник','ФГ-066','2026-12-18'),S('2026-08-08','Малина',1800,130,'UAH','cash',true,'Базар'),
 S('2026-07-30','Лохина',22000,3.1,'EUR','inv',true,'Покупець, Німеччина','ФГ-055','2026-08-29'),S('2026-08-10','Лохина',19000,140,'UAH','inv',true,'Мережа магазинів','ФГ-057','2026-08-24'),S('2026-08-12','Лохина',2600,170,'UAH','cash',true,'Купівля з поля'),S('2026-07-24','Порічка',30500,46,'UAH','inv',true,'Переробник','ФГ-053','2026-08-07'),S('2026-09-08','Обліпиха',9000,62,'UAH','inv',true,'Переробник','ФГ-064','2026-09-22'),S('2026-09-14','Обліпиха',5200,64,'UAH','inv',false,'Покупець, Київ','ФГ-065','2027-01-15'),
 T('2026-03-02','out','Матеріали на склад',196000,'UAH','inv',true,'Постачальник добрив',{mat:'m1',qty:80,doc:'112'}),T('2026-03-04','out','Матеріали на склад',90000,'UAH','inv',true,'Постачальник добрив',{mat:'m2',qty:2000,doc:'118'}),T('2026-04-02','out','Матеріали на склад',84000,'UAH','inv',true,'Постачальник захисту',{mat:'m3',qty:100,doc:'77'}),T('2026-05-06','out','Матеріали на склад',36000,'UAH','cash',true,'Сусіднє господарство',{mat:'m4',qty:20}),
 T('2026-05-20','out','Паливо',265000,'UAH','inv',true,'АЗС',{doc:'5521'}),T('2026-08-20','out','Паливо',215000,'UAH','inv',true,'АЗС',{doc:'6044'}),T('2026-08-31','out','Електроенергія',310000,'UAH','inv',true,'Енергопостачальник',{doc:'8-31'}),T('2026-09-30','out','Оренда',520000,'UAH','inv',true,'Орендодавці'),T('2026-10-15','out','Податки',190000,'UAH','inv',true,'Бюджет'),T('2026-11-30','out','Заробітна плата',1900000,'UAH','inv',true,'Постійні працівники',{note:'Сума за сезон'}),T('2026-06-01','out','Тара й пакування',640000,'UAH','inv',true,'Виробник тари',{doc:'204'}),T('2026-05-11','out','Сертифікація',95000,'UAH','inv',true,'Орган сертифікації'),T('2026-12-10','out','Електроенергія',48000,'UAH','inv',false,'Енергопостачальник',{doc:'12-10',due:'2026-12-28'}),T('2026-10-20','out','Будівельні матеріали',780000,'UAH','inv',true,'Будмаркет',{capex:true,doc:'991',note:'Склад для тари'})],
 tasks:[[-2,'Ремонт','f1','u5','Перевірити укриття після вітру',2],[1,'Ремонт','f5','u6','Оглянути крапельні лінії',1],[6,'Інше','','u4','Замовити добрива на весну',3],[14,'Обрізка','f7','u5','Почати обрізку порічки',3],[21,'Обрізка','f8','u5','Санітарна обрізка',3],[45,'Обрізка','f3','u5','Обрізка малини',7],[52,'Обрізка','f4','u5','Обрізка малини',7],[75,'Удобрення','f3','u4','Компост, 40 т',7],[-9,'Полив','f6','u6','Злити воду із системи',1,true]].map((t,i)=>({id:'t'+i,date:plus(t[0]),type:t[1],field:t[2],who:t[3],note:t[4],rem:t[5],rep:0,done:!!t[6]})),
 users:[['u1','Власник 1','Власник',2,2,2,2,2,2,2,1,'all'],['u2','Власник 2','Власник',2,2,2,2,2,2,2,1,'all'],['u3','Адміністратор','Адміністратор',2,2,2,2,0,2,2,0,'all'],['u4','Агроном','Агроном',2,2,2,1,0,2,0,0,'all'],['u5','Бригадир','Бригадир',1,2,2,2,0,0,0,0,['f1','f3','f4','f7','f8']],['u6','Працівник','Працівник',0,1,0,0,0,0,0,0,['f1','f5','f6']]].map(u=>({id:u[0],name:u[1],pos:u[2],perm:Object.fromEntries(Object.keys(MODS).slice(0,7).map((k,i)=>[k,u[3+i]])),money:!!u[10],fields:u[11],own:u[0]=='u6',owner:u[0]<'u3'}))}
}
function mig(s){s=mig2(s);if(s.v3)return s;s.v3=1;s.rot=[];s.users.forEach(u=>u.perm.rot=u.perm.fields);
 if(s.people.some(p=>p.id=='p1')&&s.fields.some(f=>f.id=='f4'))s.rot=[['f1',2028,REST,'Сидерати','Відновлення ґрунту після полуниці'],['f1',2029,'Лохина','Дюк',''],['f4',2029,REST,'Сидерати','Відновлення ґрунту після малини'],['f4',2031,'Полуниця','Румба','']].map((x,i)=>({id:'r'+i,field:x[0],from:x[1],crop:x[2],sort:x[3],note:x[4]}));return s}
function mig2(s){if(s.v2)return s;const demo=s.harvest.some(h=>h.id=='f8h3');Object.assign(s,{v2:1,people:[],crates:[],moves:[],intake:[],prices:{},log:[]});s.mods.intake=s.mods.crates=1;
 s.users.forEach(u=>{const l=u.perm.access==2||u.owner?2:u.perm.harvest;Object.assign(u.perm,{intake:l,crates:l,people:l,log:u.owner||u.perm.access?2:0})});
 if(!demo)return s;
 s.prices={Полуниця:{A:52,B:42,C:28},Малина:{A:82,B:65,C:40},Лохина:{A:120,B:95,C:60},Порічка:{A:38,B:30,C:20},Обліпиха:{A:48,B:40,C:28}};
 s.crates=[{id:'c1',name:'Ящик пластиковий, 10 кг'},{id:'c2',name:'Лоток, 5 кг'}];
 s.people=[...[1,2,3,4,5,6].map(i=>({id:'p'+i,name:'Збирач '+i,kind:'picker',phone:''})),...[1,2,3].map(i=>({id:'a'+i,name:'Фермер '+i,kind:'farmer',phone:''}))];
 const m=(date,time,kind,person,crate,qty,note='')=>s.moves.push({id:uid(),date,time,kind,person,crate,qty,note});
 m('2026-05-04','10:00','buy','','c1',1200);m('2026-05-04','10:15','buy','','c2',2000);
 const h=s.harvest.find(x=>x.id=='f8h3'),W=[1.15,1.05,1,.95,.98,.87];let kl=h.kg;s.harvest=s.harvest.filter(x=>x!=h);
 W.forEach((w,i)=>{const kg=i==5?kl:Math.round(h.kg*w/6),boxes=Math.round(kg/8.6);kl-=kg;m(h.date,'07:'+(10+i*4),'out','p'+(i+1),'c1',boxes+(i%3)*3);s.harvest.push({id:'f8p'+i,date:h.date,field:'f8',person:'p'+(i+1),boxes,crate:'c1',kg,grade:'Свіжа',cls:'A',people:1,rate:18,by:'kg',paid:i<4})});
 const I=(date,time,person,crop,sort,cls,boxes,kg,price,paid)=>s.intake.push({id:uid(),date,time,person,crop,sort,cls,boxes,crate:'c1',kg,price,cur:'UAH',rate:1,pay:'cash',paid,note:''});
 m('2026-08-03','09:20','out','a1','c1',120);m('2026-08-03','11:05','out','a2','c1',90);m('2026-08-04','08:40','out','a3','c1',60);
 I('2026-08-05','17:30','a1','Малина','Полка','A',62,545,82,true);I('2026-08-05','17:40','a1','Малина','Полка','B',24,206,65,true);I('2026-08-06','18:10','a2','Малина','Полана','A',81,712,82,false);I('2026-08-07','16:50','a3','Лохина','Дюк','A',35,322,120,true);I('2026-08-07','17:00','a3','Лохина','Дюк','C',12,104,60,false);
 m('2026-08-12','12:00','in','a1','c1',20,'Порожні');m('2026-08-12','12:30','lost','a3','c1',3,'Зламані');
 if(!s.users.some(u=>u.id=='u7'))s.users.push({id:'u7',name:'Приймальник',pos:'Комірник',perm:{fields:0,plan:1,works:0,harvest:1,fin:0,stock:1,access:0,intake:2,crates:2,people:2,log:0},money:true,fields:'all',own:true,owner:false});return s}
const blank=()=>({...mig(seed()),people:[],crates:[],moves:[],intake:[],prices:{},rot:[],fields:[],harvest:[],works:[],tx:[],tasks:[],mats:[],log:[],open:{cash:{UAH:0,PLN:0,EUR:0},inv:{UAH:0,PLN:0,EUR:0}}});
let S=blank();
let U={view:'home',as:'u1',year:'2026',hd:'',m:today().slice(0,7)},prev=null;
const save=()=>Cloud.changed();
const now=()=>new Date().toTimeString().slice(0,5);
const uk=f=>{const l=L;L='uk';try{return f()}finally{L=l}};
const lg=(a,{id:rid,...x}={})=>S.log.push({id:uid(),rid,at:today()+' '+now(),who:Cloud.who()?.name||me().name,a,...x});
function commit(fn,msg,extra,x){prev=JSON.stringify(S);fn();lg(x?.a||msg,x);save();draw();toast(msg,extra)}
let tt;function toast(m,extra){const t=$('#toast');t.innerHTML=esc(m)+(" <button data-a=\"undo\">"+$t("Скасувати")+"</button>")+(extra||'');clearTimeout(tt);tt=setTimeout(()=>t.innerHTML='',9000)}
const me=()=>S.users.find(u=>u.id==U.as)||S.users[0];
const on=k=>!(k in S.mods)||S.mods[k],can=(k,l=1)=>on(k)&&me().perm[k]>=l,money=()=>me().money;
const chg=(id,y)=>{const c=S.rot.filter(r=>r.field==id&&r.from<=+y).sort((a,b)=>b.from-a.from)[0],f=S.fields.find(q=>q.id==id);return c&&f&&+f.year>c.from&&+f.year<=+y?undefined:c};
const at=(f,y)=>{const c=chg(f.id,y);return c?{...f,crop:c.crop,sort:c.sort,year:c.crop==REST?c.from:+c.planted||c.from}:f};
const F=(id,y=U.year)=>{const f=S.fields.find(f=>f.id==id);return f&&at(f,y)},cs=f=>esc(f.crop)+(f.sort?' «'+esc(f.sort)+'»':''),cy=()=>+today().slice(0,4);
const M=id=>S.mats.find(m=>m.id==id);
const allF=()=>S.fields.filter(f=>S.mods.gh||f.kind!='gh').map(f=>at(f,U.year)),myF=()=>allF().filter(f=>me().fields=='all'||me().fields.includes(f.id));
const okF=id=>myF().some(f=>f.id==id),yr=o=>o.date.startsWith(U.year),sum=(a,f)=>a.reduce((x,y)=>x+f(y),0);
const mon=u=>money()?num(u/S.rates[S.cur])+' '+SY[S.cur]:$t("приховано"),base=o=>o.amount*o.rate;
const matP=id=>{const b=S.tx.filter(t=>t.mat==id),q=sum(b,t=>t.qty);return q?sum(b,base)/q:0};
const matC=w=>w.mat?w.qty*matP(w.mat):0,left=id=>sum(S.tx.filter(t=>t.mat==id),t=>t.qty)-sum(S.works.filter(w=>w.mat==id),w=>w.qty);
const hp=x=>(x.by=='box'?x.boxes||0:x.kg)*x.rate,P=id=>S.people.find(p=>p.id==id),C=id=>S.crates.find(c=>c.id==id),ip=x=>x.kg*x.price,ib=x=>ip(x)*x.rate,pn=id=>esc(P(id)?.name||'');
const lot=h=>F(h.field,h.date.slice(0,4)).crop.slice(0,3).toUpperCase()+'-'+h.date.slice(2).replace(/-/g,'')+'-'+(F(h.field).name.replace(/\D/g,'')||F(h.field).name.slice(0,3));
const mv=()=>[...S.moves,...S.intake.filter(x=>x.crate&&x.boxes).map(x=>({...x,ref:'intake',kind:'in',qty:x.boxes,note:$t("З ягодою, приймання")})),...S.harvest.filter(x=>x.crate&&x.boxes&&x.person).map(x=>({...x,ref:'harvest',kind:'in',qty:x.boxes,note:$t("З ягодою, збір")}))];
const held=(p,c)=>sum(mv().filter(m=>m.person==p&&(!c||m.crate==c)),m=>m.kind=='out'?m.qty:m.kind=='buy'?0:-m.qty);
const free=c=>sum(mv().filter(m=>m.crate==c),m=>m.kind=='buy'||m.kind=='in'?m.qty:m.kind=='out'?-m.qty:m.person?0:-m.qty);
const ownKg=c=>sum(S.harvest.filter(h=>yr(h)&&F(h.field)?.crop==c),h=>h.kg),buyKg=c=>sum(S.intake.filter(x=>yr(x)&&x.crop==c),x=>x.kg);
const bought=()=>{const B=S.intake.filter(yr);return{kg:sum(B,x=>x.kg),cost:sum(B,ib),rev:sum(sales().filter(t=>!t.field),t=>{const b=buyKg(t.crop);return b?base(t)*b/(b+ownKg(t.crop)):0})}};
const byT=(a,b)=>(a.date+(a.time||''))<(b.date+(b.time||''))?1:-1,MK={out:'Видано',in:'Здано',lost:'Втрачено',buy:'На склад'};
const isCap=t=>t.capex,sales=()=>S.tx.filter(t=>yr(t)&&t.kind=='in'),gen=()=>S.tx.filter(t=>yr(t)&&t.kind=='out'&&!t.mat&&!isCap(t)&&!F(t.field));
function econ(){const fs=allF(),H=S.harvest.filter(yr),R=fs.map(f=>{const w=S.works.filter(x=>yr(x)&&x.field==f.id),h=H.filter(x=>x.field==f.id),kg=sum(h,x=>x.kg);
 const direct=sum(w,x=>base(x)+matC(x))+sum(h,x=>hp(x))+sum(S.tx.filter(t=>yr(t)&&t.kind=='out'&&t.field==f.id&&!t.mat&&!isCap(t)),base);
 const rev=sum(sales(),t=>{if(t.field)return t.field==f.id?base(t):0;if(t.crop!=f.crop)return 0;const c=fs.filter(x=>x.crop==f.crop),tot=sum(H.filter(x=>c.some(y=>y.id==x.field)),x=>x.kg)+buyKg(f.crop);return base(t)*(tot?kg/tot:f.area/sum(c,x=>x.area))});
 return{f,kg,direct,rev}});const G=sum(gen(),base),ta=sum(fs,f=>f.area),tr=sum(R,r=>r.rev);
 R.forEach(r=>{r.gen=S.alloc=='none'?0:G*(S.alloc=='rev'&&tr?r.rev/tr:r.f.area/ta);r.cost=r.direct+r.gen;r.profit=r.rev-r.cost});return R}
const tasks=()=>S.tasks.filter(t=>(!t.field||okF(t.field))&&(!me().own||t.who==me().id)).sort((a,b)=>a.date<b.date?-1:1);
const td=(l,v,c='')=>`<td data-l="${l}" class="${c}">${v}</td>`;
const table=(h,rows)=>rows.length?`<table class="stack"><thead><tr>${h.map(x=>`<th class="${x[1]||''}">${x[0]}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>td(h[i][0],c,h[i][1])).join('')}</tr>`).join('')}</tbody></table>`:("<p class=\"mute\">"+$t("Записів ще немає.")+"</p>");
const act=(k,id,l)=>can(l,2)?`<span class="row"><button class="s" data-a="edit" data-k="${k}" data-id="${ea(id)}">${$t("Змінити")}</button><button class="s" data-a="del" data-k="${k}" data-id="${ea(id)}">${$t("Видалити")}</button></span>`:'';
const fn=id=>F(id)?esc(F(id).name)+' – '+esc(F(id).crop):$t("Усе господарство");
const years=()=>`<label class="row mute">${$t("Сезон")} <select data-c="year" id="year" style="width:auto">${[...new Set([...Array(7)].map((_,i)=>String(cy()+i)).concat(U.year,S.works.concat(S.tx,S.harvest,S.intake).map(x=>x.date.slice(0,4))))].sort().map(y=>`<option ${y==U.year?'selected':''}>${esc(y)}</option>`).join('')}</select></label>`;
const curs=()=>money()?`<label class="row mute">${$t("Валюта звіту")} <select data-c="cur" id="cur" style="width:auto">${Object.keys(SY).map(c=>`<option ${c==S.cur?'selected':''}>${c}</option>`).join('')}</select></label>`:'';
const head=(t,b='')=>`<section class="row sp" style="margin-bottom:0"><h1>${t}</h1><div class="row">${b}</div></section>`;
const btn=(k,t,p)=>`<button data-a="new" data-k="${k}" class="${p||''}">${t}</button>`;
const plan=()=>`<div class="plan">${myF().map(f=>{const kg=sum(S.harvest.filter(h=>yr(h)&&h.field==f.id),h=>h.kg);return`<button class="plot" data-a="field" data-id="${ea(f.id)}" style="--a:${Math.max(3,+f.area||0)};--c:${col(f.crop)}"><span><b>${esc(f.name)}</b>${cs(f)}<br>${num(f.area,2)} ${$t("га")}${f.kind=='gh'?(", "+$t("теплиця")):''}</span>${can('harvest')&&!(+U.year>cy()&&!kg)&&f.crop!=REST?`<span><strong>${num(kg/1000,1)} ${$t("т")}</strong><br>${$t("зібрано")}</span>`:chg(f.id,U.year)?.from==U.year?("<span>"+$t("Зміна цього сезону")+"</span>"):''}</button>`}).join('')}</div>`;
const taskRow=t=>{const late=!t.done&&t.date<today();return`<div class="task ${t.done?'done':''}"><input type="checkbox" data-c="done" data-id="${ea(t.id)}" id="k${esc(t.id)}" ${t.done?'checked':''} aria-label="${$t("Зроблено")}"><div><b>${esc(t.type)}${t.note?': '+ea(TL(t.note)):''}</b><br><span class="mute"><span class="${late?'bad':''}">${fd(t.date)}${late?(", "+$t("прострочено")):t.date==today()?(", "+$t("сьогодні")):''}</span> · ${fn(t.field)} · ${esc(S.users.find(u=>u.id==t.who)?.name||$t("не призначено"))}</span></div>${can('plan',2)?`<button class="s" data-a="edit" data-k="tasks" data-id="${ea(t.id)}">${$t("Змінити")}</button>`:''}</div>`};
const bars=(rows,f)=>{const m=Math.max(1,...rows.map(r=>Math.abs(r[1])));return rows.map(r=>`<div class="bar"><span>${ea(TL(r[0]))}</span><div><i style="width:${Math.abs(r[1])/m*100}%;--c:${r[2]}"></i></div><span class="${r[1]<0?'bad':''}">${f(r[1])}</span></div>`).join('')};

const owe=p=>sum(S.harvest.filter(x=>x.person==p&&!x.paid),hp)+sum(S.intake.filter(x=>x.person==p&&!x.paid),ib);
const MONEY=['amount','price','rate','cur'];
const logT=a=>table([[$t("Коли")],[$t("Хто")],[$t("Дія")],[$t("Запис")],[$t("Дії")]],a.map(([l,i])=>[esc(l.at.slice(0,10).split('-').reverse().join('.')+l.at.slice(10)),esc(l.who),`<b>${ea(TL(l.a))}</b>`,(l.t?ea(TL(l.t)):'')+(l.d||[]).filter(d=>money()||!MONEY.includes(d[0])).map(d=>`<br><span class="mute">${esc(d[1])}: ${ea(TL(d[2]||$t("порожньо")))} → </span>${ea(TL(d[3]||$t("порожньо")))}`).join(''),l.o&&can('log',2)&&!S[l.l].some(x=>x.id==l.o.id)?`<button class="s" data-a="restore" data-id="${i}">${$t("Повернути")}</button>`:'']));
const nxt=id=>S.rot.filter(r=>r.field==id&&r.from>+U.year).sort((a,b)=>a.from-b.from).map(r=>($t("з")+" ")+r.from+' '+esc(r.crop)).join(', ');
const V={
rot(){const st=U.rs||cy(),Y=[...Array(7)].map((_,i)=>st+i),fs=myF(),e=can('rot',2),cr=[...new Set(fs.flatMap(f=>Y.map(y=>F(f.id,y).crop)))].sort((a,b)=>(a==REST)-(b==REST));
 return head($t("План сезонів"),`<button data-a="yrs" data-id="-1" aria-label="${$t("Раніші сезони")}">←</button><b>${Y[0]}–${Y[6]}</b><button data-a="yrs" data-id="1" aria-label="${$t("Пізніші сезони")}">→</button>`+(e?btn('rot',$t("Запланувати зміну"),'p'):''))
 +`<p class="mute" style="margin-top:10px">${e?($t("Натисніть клітинку, щоб змінити культуру або поставити простій з цього сезону.")+" "):''}${$t("Натисніть рік, щоб вибрати цей сезон у всій програмі.")}</p><section class="scroll"><table class="rot"><thead><tr><th>${$t("Поле")}</th>${Y.map(y=>`<th><button class="s" data-a="seas" data-id="${y}" ${y==U.year?'aria-pressed="true"':''}>${y}</button></th>`).join('')}</tr></thead><tbody>${fs.map(f=>`<tr><th><b>${esc(f.name)}</b><br>${num(f.area,2)} ${$t("га")}</th>${Y.map(y=>{const c=F(f.id,y),n=y-c.year+1,ch=chg(f.id,y)?.from==y;return`<td><button data-a="${e?'cell':'none'}" data-id="${ea(f.id)}" data-y="${y}" style="--c:${col(c.crop)}" class="${ch?'ch':''}"><b>${esc(c.crop)}</b><span>${c.crop==REST?esc(c.sort||$t("відновлення")):n>0?nth(n):$t("ще не посаджено")}</span></button></td>`}).join('')}</tr>`).join('')}</tbody></table></section>
 <section><h2>${$t("Площа за сезонами, га")}</h2><div class="scroll"><table style="min-width:620px"><thead><tr><th>${$t("Культура")}</th>${Y.map(y=>`<th class="n">${y}</th>`).join('')}</tr></thead><tbody>${cr.map(c=>`<tr><td><b>${esc(c)}</b></td>${Y.map(y=>{const a=sum(fs.filter(f=>F(f.id,y).crop==c),f=>f.area);return`<td class="n">${a?num(a,2):'–'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div></section>
 <section><h2>${$t("Заплановані зміни")}</h2>${table([[$t("Сезон")],[$t("Поле")],[$t("Було")],[$t("Буде")],[$t("Примітка")],[$t("Дії")]],S.rot.filter(x=>okF(x.field)).sort((a,b)=>a.from-b.from).map(x=>[`<b>${x.from}</b>`,esc(F(x.field).name),esc(F(x.field,x.from-1).crop),cs(x)+(x.crop!=REST&&x.planted&&x.planted!=x.from?'<br><span class="mute">'+$t("посаджено")+' '+esc(x.planted)+'</span>':''),esc(x.note),act('rot',x.id,'rot')]))}</section>`},
home(){const T=tasks(),rem=T.filter(t=>!t.done&&plus(-(t.rem||0),t.date)<=today()),E=econ(),inc=sum(sales(),base),exp=sum(E,r=>r.direct)+sum(gen(),base)+bought().cost;
 const kg=sum(S.harvest.filter(h=>yr(h)&&okF(h.field)),h=>h.kg);
 return head(can('fields')?(+U.year>cy()?($t("План на сезон")+" ")+esc(U.year):$t("Поля й збір")):$t("Мої завдання"),years()+curs())+(can('fields')?plan()+("<p class=\"mute\" style=\"margin-top:8px\">"+$t("Умовна схема, не карта. Натисніть на поле, щоб відкрити його журнал.")+"</p>"):'')
 +(can('fields')?`<section class="kpi"><div><b>${num(sum(myF(),f=>f.area),2)} ${$t("га")}</b><span>${$t("угідь")}</span></div>${can('harvest')?`<div><b>${num(kg/1000,1)} ${$t("т")}</b><span>${$t("зібрано за сезон")}</span></div>`:''}${can('fin')&&money()?`<div><b>${mon(inc)}</b><span>${$t("продано")}</span></div><div><b>${mon(exp)}</b><span>${$t("витрати без інвестицій")}</span></div><div><b class="${inc<exp?'bad':'ok'}">${mon(inc-exp)}</b><span>${$t("прибуток")}</span></div>`:''}</section>`:'')
 +`<div class="two">${can('plan')?`<section><h2>${$t("Нагадування")}: ${rem.length}</h2>${rem.map(taskRow).join('')||("<p class=\"mute\">"+$t("Термінових робіт немає.")+"</p>")}<h3 style="margin-top:22px">${$t("Далі за планом")}</h3>${T.filter(t=>!t.done&&!rem.includes(t)).slice(0,4).map(taskRow).join('')||("<p class=\"mute\">"+$t("Нічого не заплановано.")+"</p>")}</section>`:''}
 ${can('fin')&&money()?`<section><h2>${$t("Прибуток з гектара")}</h2>${bars(E.map(r=>[r.f.name+', '+r.f.crop,r.f.area?r.profit/r.f.area:0,col(r.f.crop)]),mon)}</section>`:''}</div>`},
fields(){const E=econ();return head($t("Угіддя"),years()+(can('fields',2)?btn('fields',$t("Додати угіддя"),'p'):''))+`<section>${table([[$t("Назва")],[$t("Культура")],[$t("Площа"),'n'],[$t("Зібрано"),'n'],...(money()?[[$t("Витрати"),'n'],[$t("За 1 кг"),'n'],[$t("Прибуток"),'n']]:[]),[$t("Дії")]],E.filter(r=>okF(r.f.id)).map(r=>[`<b>${esc(r.f.name)}</b>${r.f.kind=='gh'?("<br><span class=\"mute\">"+$t("Теплиця.")+" ")+esc(r.f.cycle)+'</span>':''}`,`${cs(r.f)}<br><span class="mute">${r.f.crop==REST?$t("з сезону"):$t("посаджено")} ${esc(r.f.year)}</span>`,num(r.f.area,2)+(" "+$t("га")),num(r.kg)+(" "+$t("кг")),...(money()?[mon(r.cost),r.kg?num(r.cost/r.kg/S.rates[S.cur],2)+' '+SY[S.cur]:'–',mon(r.profit)]:[]),`<button class="s" data-a="field" data-id="${ea(r.f.id)}">${$t("Журнал")}</button> ${can('fields',2)?`<button class="s" data-a="edit" data-k="fields" data-id="${ea(r.f.id)}">${$t("Змінити")}</button>`:''}`]))}</section>`},
plan(){const[y,m]=U.m.split('-').map(Number),st=(new Date(y,m-1,1).getDay()+6)%7,n=new Date(y,m,0).getDate(),T=tasks();
 const cells=[...Array(st)].map(()=>'<div class="d"></div>').concat([...Array(n)].map((_,i)=>{const d=U.m+'-'+String(i+1).padStart(2,'0');return`<div class="d ${d==today()?'t':''}"><b>${i+1}</b>${T.filter(t=>t.date==d).map(t=>`<button style="--c:${t.done?'#6d5561':F(t.field)?col(F(t.field).crop):'#2f5b57'}" data-a="${can('plan',2)?'edit':'none'}" data-k="tasks" data-id="${ea(t.id)}" title="${esc(t.note)}" aria-label="${esc(t.type)+' '+esc(t.note)}">${esc(t.type)}</button>`).join('')}</div>`}));while(cells.length%7)cells.push('<div class="d"></div>');
 return head($t("План робіт"),years()+(can('plan',2)?btn('tasks',$t("Запланувати"),'p'):''))+`<section><div class="row sp" style="margin-bottom:12px"><button data-a="mon" data-id="-1" aria-label="${$t("Попередній місяць")}">←</button><h2 style="margin:0">${new Date(y,m-1,1).toLocaleDateString(LOC[L],{month:'long',year:'numeric'})}</h2><button data-a="mon" data-id="1" aria-label="${$t("Наступний місяць")}">→</button></div><div class="cal">${[$t("Пн"),$t("Вт"),$t("Ср"),$t("Чт"),$t("Пт"),$t("Сб"),$t("Нд")].map(x=>`<div class="h">${x}</div>`).join('')+cells.join('')}</div></section><div class="two"><section><h2>${$t("Зробити")}</h2>${T.filter(t=>!t.done).map(taskRow).join('')||("<p class=\"mute\">"+$t("Усе зроблено.")+"</p>")}</section><section><h2>${$t("Зроблено")}</h2>${T.filter(t=>t.done).reverse().slice(0,20).map(taskRow).join('')||("<p class=\"mute\">"+$t("Ще нічого.")+"</p>")}</section></div>`},
works(){const A=S.works.filter(w=>yr(w)&&okF(w.field)).sort((a,b)=>a.date<b.date?1:-1);return head($t("Журнал робіт"),years()+(can('works',2)?btn('works',$t("Записати роботу"),'p'):'')+`<button data-a="csv" data-id="works">${$t("Копіювати таблицю")}</button>`)+`<section>${table([[$t("Дата")],[$t("Робота")],[$t("Поле")],[$t("Люди")],[$t("Матеріал")],[$t("Вартість"),'n'],[$t("Дії")]],A.map(w=>[fd(w.date),`<b>${esc(w.type)}</b>${w.note?'<br><span class="mute">'+esc(w.note)+'</span>':''}`,fn(w.field),`${num(w.people)} × ${num(w.days,1)} ${$t("дн.")}`,M(w.mat)?esc(M(w.mat).name)+', '+num(w.qty,1)+' '+esc(M(w.mat).unit)+(M(w.mat).org?'':("<br><span class=\"bad\">"+$t("Органіку не підтверджено")+"</span>")):'',money()?`${num(w.amount)} ${SY[w.cur]}${w.mat?("<br><span class=\"mute\">+ "+$t("матеріал")+" ")+mon(matC(w))+'</span>':''}${w.paid?'':("<br><span class=\"bad\">"+$t("не виплачено")+"</span>")}`:$t("приховано"),act('works',w.id,'works')]))}</section>`},
harvest(){const A=S.harvest.filter(h=>yr(h)&&okF(h.field)).sort(byT),G=(f,h)=>h.grade,by=k=>{const m={};A.forEach(h=>{const f=F(h.field),n=k(f,h);m[n]=m[n]||[n,0,k==G?'#b81f2e':col(f.crop)];m[n][1]+=h.kg});return Object.values(m).sort((a,b)=>b[1]-a[1])},kg=x=>num(x)+(" "+$t("кг"));
 const ds=[...new Set(A.filter(h=>h.person).map(h=>h.date))];if(!ds.includes(U.hd))U.hd='';const w={};A.filter(h=>h.person&&(!U.hd||h.date==U.hd)).forEach(h=>{const o=w[h.person]=w[h.person]||{b:0,k:0,s:0,u:0};o.b+=h.boxes||0;o.k+=h.kg;o.s+=hp(h);if(!h.paid)o.u+=hp(h)});const W=Object.entries(w).sort((a,b)=>b[1].k-a[1].k),t=k=>sum(W,x=>x[1][k]);
 const L={};A.forEach(h=>{const k=h.date+'|'+h.field;(L[k]=L[k]||[]).push(h)});
 return head(($t("Збір")+": ")+num(sum(A,h=>h.kg)/1000,1)+(" "+$t("т")),years()+(can('harvest',2)?btn('crew',$t("Збір за працівниками"),'p')+btn('harvest',$t("Одним записом")):'')+`<button data-a="csv" data-id="harvest">${$t("Копіювати таблицю")}</button>`)
 +`<section><div class="row sp"><h2>${$t("Працівники")}</h2><label class="row mute">${$t("Період")} <select id="hd" data-c="hd" style="width:auto"><option value="">${$t("Увесь сезон")}</option>${ds.map(d=>`<option value="${d}" ${d==U.hd?'selected':''}>${fd(d)}</option>`).join('')}</select></label></div>${table([[$t("Працівник")],[$t("Ящики"),'n'],[$t("Вага"),'n'],[$t("На ящик"),'n'],...(money()?[[$t("Заробіток"),'n'],[$t("Не виплачено"),'n']]:[])],[...W.map(([id,o])=>[`<button class="s" data-a="person" data-id="${ea(id)}">${pn(id)}</button>`,num(o.b),kg(o.k),o.b?num(o.k/o.b,1)+(" "+$t("кг")):'–',...(money()?[num(o.s)+(" "+$t("грн")),`<span class="${o.u?'bad':''}">${num(o.u)} ${$t("грн")}</span>`]:[])]),...(W.length?[[("<b>"+$t("Разом")+"</b>"),`<b>${num(t('b'))}</b>`,`<b>${kg(t('k'))}</b>`,t('b')?num(t('k')/t('b'),1)+(" "+$t("кг")):'–',...(money()?[`<b>${num(t('s'))} ${$t("грн")}</b>`,`<b>${num(t('u'))} ${$t("грн")}</b>`]:[])]]:[])])}<p class="mute" style="margin-top:8px">${$t("Тут лише записи з іменами. Збір, внесений одним записом, видно в партіях.")}</p></section>`
 +`<div class="two"><section><h2>${$t("За культурою")}</h2>${bars(by(f=>f.crop),kg)}<h2 style="margin-top:24px">${$t("За призначенням")}</h2>${bars(by(G),kg)}</section><section><h2>${$t("За полем і сортом")}</h2>${bars(by(f=>f.name+', '+f.sort),kg)}</section></div><section><h2>${$t("Партії")}</h2>${table([[$t("Партія")],[$t("Дата")],[$t("Поле")],[$t("Збирачі"),'n'],[$t("Ящики"),'n'],[$t("Вага"),'n'],...(money()?[[$t("Оплата збору"),'n']]:[]),[$t("Дії")]],Object.entries(L).map(([k,a])=>[`<b>${esc(lot(a[0]))}</b>`,fd(a[0].date),fn(a[0].field)+', '+esc(F(a[0].field).sort),num(sum(a,h=>h.person?1:h.people)),sum(a,h=>h.boxes||0)?num(sum(a,h=>h.boxes||0)):'–',kg(sum(a,h=>h.kg)),...(money()?[num(sum(a,hp))+(" "+$t("грн"))+(a.some(h=>!h.paid)?("<br><span class=\"bad\">"+$t("є невиплачене")+"</span>"):'')]:[]),`<button class="s" data-a="lot" data-id="${ea(k)}">${$t("Відкрити")}</button>`]))}</section>`},
intake(){const A=S.intake.filter(yr).sort(byT),fm={};A.forEach(x=>{const o=fm[x.person]=fm[x.person]||{b:0,k:0,s:0,u:0};o.b+=x.boxes;o.k+=x.kg;o.s+=ib(x);if(!x.paid)o.u+=ib(x)});const T=Object.entries(fm).sort((a,b)=>b[1].k-a[1].k),kb=x=>`<span class="${x?'bad':''}">${mon(x)}</span>`;
 return head($t("Приймання від фермерів"),years()+curs()+(can('intake',2)?btn('intake',$t("Прийняти товар"),'p'):'')+`<button data-a="csv" data-id="intake">${$t("Копіювати таблицю")}</button>`)
 +`<section class="kpi"><div><b>${num(sum(A,x=>x.kg))} ${$t("кг")}</b><span>${$t("прийнято")}</span></div><div><b>${num(sum(A,x=>x.boxes))}</b><span>${$t("ящиків")}</span></div>${money()?`<div><b>${mon(sum(A,ib))}</b><span>${$t("на суму")}</span></div><div><b>${mon(sum(A.filter(x=>!x.paid),ib))}</b><span>${$t("ще не виплачено")}</span></div>`:''}</section>
 <div class="two"><section><h2>${$t("Фермери")}</h2>${table([[$t("Фермер")],[$t("Ящики"),'n'],[$t("Вага"),'n'],...(money()?[[$t("Винні ми"),'n']]:[])],T.map(([id,o])=>[`<button class="s" data-a="person" data-id="${ea(id)}">${pn(id)}</button>`,num(o.b),num(o.k)+(" "+$t("кг")),...(money()?[kb(o.u)]:[])]))}</section>
 ${money()?`<section><h2>${$t("Ціни приймання, грн за кг")}</h2><table><thead><tr><th>${$t("Культура")}</th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>${[...new Set([...allF().map(f=>f.crop).filter(c=>c!=REST),...Object.keys(S.prices)])].map((c,i)=>`<tr><td>${esc(c)}</td>${['A','B','C'].map(q=>`<td><input type="number" min="0" step="any" inputmode="decimal" id="pr${i}${q}" data-c="price" data-k="${ea(c)}" data-id="${q}" value="${ea(S.prices[c]?.[q]??'')}" aria-label="${esc(c)}, ${$t("клас")} ${q}" ${can('intake',2)?'':'disabled'}></td>`).join('')}</tr>`).join('')}</tbody></table><p class="mute" style="margin-top:8px">${$t("Ціна сама підставляється в новий запис, там її можна змінити. Старі записи залишаються зі своєю ціною.")}</p></section>`:''}</div>
 <section><h2>${$t("Журнал приймання")}</h2>${table([[$t("Коли")],[$t("Фермер")],[$t("Ягода")],[$t("Клас")],[$t("Ящики"),'n'],[$t("Вага"),'n'],...(money()?[[$t("Ціна"),'n'],[$t("Сума"),'n']]:[]),[$t("Дії")]],A.map(x=>[fd(x.date)+'<br><span class="mute">'+esc(x.time)+'</span>',`<b>${pn(x.person)}</b>`,esc(x.crop)+(x.sort?' «'+esc(x.sort)+'»':'')+(x.note?'<br><span class="mute">'+esc(x.note)+'</span>':''),esc(x.cls||'–'),num(x.boxes),num(x.kg,1)+(" "+$t("кг")),...(money()?[num(x.price,2)+' '+SY[x.cur],`<b>${num(ip(x))} ${SY[x.cur]}</b>${x.paid?'':("<br><span class=\"bad\">"+$t("не виплачено")+"</span>")}`]:[]),act('intake',x.id,'intake')]))}</section>`},
crates(){const A=mv().filter(yr).sort(byT),H=[];S.people.forEach(p=>S.crates.forEach(c=>{const q=held(p.id,c.id);if(q)H.push([p,c,q,mv().filter(m=>m.person==p.id&&m.crate==c.id&&m.kind=='out').sort(byT)[0]])}));H.sort((a,b)=>b[2]-a[2]);const e=can('crates',2);
 return head($t("Тара для збору"),years()+(e?btn('moves',$t("Видати тару"),'p')+`<button data-a="new" data-k="moves" data-m="in">${$t("Прийняти тару")}</button>`+btn('crates',$t("Додати вид тари")):'')+`<button data-a="csv" data-id="moves">${$t("Копіювати таблицю")}</button>`)
 +`<section>${table([[$t("Вид тари")],[$t("Усього"),'n'],[$t("На складі"),'n'],[$t("На руках"),'n'],[$t("Дії")]],S.crates.map(c=>{const f=free(c.id),o=sum(S.people,p=>held(p.id,c.id));return[`<b>${esc(c.name)}</b>`,num(f+o),`<span class="${f<0?'bad':''}">${num(f)}</span>`,num(o),e?`<span class="row"><button class="s" data-a="new" data-k="moves" data-m="buy" data-r="${ea(c.id)}">${$t("Поповнити")}</button><button class="s" data-a="edit" data-k="crates" data-id="${ea(c.id)}">${$t("Змінити")}</button></span>`:'']}))}</section>
 <section><h2>${$t("У кого наша тара")}</h2>${table([[$t("Людина")],[$t("Тара")],[$t("Не здано"),'n'],[$t("Остання видача")],[$t("Дії")]],H.map(([p,c,q,l])=>[`<button class="s" data-a="person" data-id="${ea(p.id)}">${esc(p.name)}</button>`,esc(c.name),q<0?`<span class="bad">${$t("здано на")} ${num(-q)} ${$t("більше")}</span>`:`<b>${num(q)}</b>`,l?fd(l.date)+' '+esc(l.time):'–',e&&q>0?`<button class="s" data-a="new" data-k="moves" data-m="in" data-p="${ea(p.id)}" data-r="${ea(c.id)}" data-q="${q}">${$t("Прийняти")}</button>`:'']))}</section>
 <section><h2>${$t("Видача і повернення")}</h2>${table([[$t("Коли")],[$t("Дія")],[$t("Людина")],[$t("Тара")],[$t("Кількість"),'n'],[$t("Примітка")],[$t("Дії")]],A.map(m=>[fd(m.date)+' '+esc(m.time||''),`<b>${$t(MK[m.kind])}</b>`,pn(m.person),esc(C(m.crate)?.name),num(m.qty),esc(m.note),m.ref?(can(m.ref,2)?`<button class="s" data-a="edit" data-k="${m.ref}" data-id="${ea(m.id)}">${$t("Відкрити запис")}</button>`:''):act('moves',m.id,'crates')]))}<p class="mute" style="margin-top:8px">${$t("Ящики, здані з ягодою у зборі чи прийманні, додаються сюди самі.")}</p></section>`},
people(){const t=(k,n)=>`<section><h2>${n}</h2>${table([[$t("Ім’я")],[$t("Телефон")],[$t("Здано ягоди"),'n'],[$t("Не здано тари"),'n'],...(money()?[[$t("До виплати"),'n']]:[]),[$t("Дії")]],S.people.filter(p=>p.kind==k).map(p=>[`<b>${esc(p.name)}</b>`,esc(p.phone),num(sum(S.harvest.concat(S.intake).filter(x=>yr(x)&&x.person==p.id),x=>x.kg))+(" "+$t("кг")),num(held(p.id)),...(money()?[owe(p.id)?`<b class="bad">${mon(owe(p.id))}</b>`:mon(0)]:[]),`<span class="row"><button class="s" data-a="person" data-id="${ea(p.id)}">${$t("Картка")}</button>${can('people',2)?`<button class="s" data-a="edit" data-k="people" data-id="${ea(p.id)}">${$t("Змінити")}</button>`:''}</span>`]))}</section>`;return head($t("Люди"),years()+(can('people',2)?btn('people',$t("Додати людину"),'p'):''))+t('picker',$t("Збирачі"))+t('farmer',$t("Фермери, які здають ягоду"))},
log(){return head($t("Історія змін"))+`<p class="mute" style="margin-top:10px">${$t("Хто, коли і що змінив. Видалений запис можна повернути.")}</p><section>${logT(S.log.map((l,i)=>[l,i]).reverse().slice(0,300))}</section>`},
fin(){if(!money())return head($t("Фінанси"))+("<section><p>"+$t("Суми приховані для цієї посади.")+"</p></section>");const s=sales(),t=S.tx.filter(yr),E=econ(),out=t.filter(x=>x.kind=='out'),wk=S.works.filter(yr),hv=S.harvest.filter(yr);
 const inc=sum(s,base),gcost=sum(gen(),base),B=bought(),IN=S.intake.filter(yr),exp=sum(E,r=>r.direct)+gcost+B.cost,cap=sum(out.filter(isCap),base),rec=sum(s.filter(x=>x.paid),base),paid=sum(out.filter(x=>x.paid),base)+sum(wk.filter(x=>x.paid),base)+sum(hv.filter(x=>x.paid),x=>hp(x))+sum(IN.filter(x=>x.paid),ib);
 const debt=t.filter(x=>!x.paid).sort((a,b)=>(a.due||'')<(b.due||'')?-1:1),bal=(p,c)=>S.open[p][c]+sum(S.tx.filter(x=>x.pay==p&&x.cur==c&&x.paid),x=>x.kind=='in'?x.amount:-x.amount)-sum(S.works.filter(x=>x.pay==p&&x.cur==c&&x.paid),x=>x.amount)-sum(S.intake.filter(x=>x.pay==p&&x.cur==c&&x.paid),ip)-(p=='inv'&&c=='UAH'?sum(S.harvest.filter(x=>x.paid),x=>hp(x)):0);
 const cats={};gen().forEach(x=>cats[x.cat]=(cats[x.cat]||0)+base(x));
 return head($t("Фінанси"),years()+curs()+(can('fin',2)?btn('sale',$t("Продаж"),'p')+btn('cost',$t("Витрата")):''))+`<section class="kpi"><div><b>${mon(inc)}</b><span>${$t("продано")}</span></div><div><b>${mon(exp)}</b><span>${$t("витрачено на сезон")}</span></div><div><b class="${inc<exp?'bad':'ok'}">${mon(inc-exp)}</b><span>${$t("прибуток")}</span></div><div><b>${mon(cap)}</b><span>${$t("інвестиції, окремо")}</span></div></section>
 <div class="two"><section><h2>${$t("Рух грошей за сезон")}</h2>${bars([[$t("Надійшло"),rec,'#27703a'],[$t("Виплачено"),paid,'#a3154c'],[$t("Різниця"),rec-paid,'#c98a00']],mon)}<p class="mute" style="margin-top:8px">${$t("Сюди входять інвестиції й закупівлі на склад. Прибуток рахує лише використані матеріали, навіть якщо фактуру ще не оплачено.")}</p></section><section><h2>${$t("Залишки")}</h2><table><thead><tr><th>${$t("Де")}</th>${Object.keys(SY).map(c=>`<th class="n">${c}</th>`).join('')}</tr></thead><tbody>${[['cash',$t("Готівка")],['inv',$t("Рахунок")]].map(p=>`<tr><td>${p[1]}</td>${Object.keys(SY).map(c=>`<td class="n ${bal(p[0],c)<0?'bad':''}">${num(bal(p[0],c))}</td>`).join('')}</tr>`).join('')}</tbody></table></section></div>
 <section><h2>${$t("Неоплачені рахунки")}</h2><p>${$t("Не виплачено за роботи й збір")}: <b>${mon(sum(wk.filter(x=>!x.paid),base)+sum(hv.filter(x=>!x.paid),x=>hp(x)))}</b>. ${$t("Винні фермерам за ягоду")}: <b>${mon(sum(IN.filter(x=>!x.paid),ib))}</b></p>${table([[$t("Строк")],[$t("Контрагент")],[$t("Документ")],[$t("Сума"),'n'],[$t("Дії")]],debt.map(x=>[`<span class="${x.due&&x.due<today()?'bad':''}">${x.due?fd(x.due)+(x.due<today()?(", "+$t("прострочено")):''):$t("не вказано")}</span>`,`<b>${esc(x.who)}</b><br><span class="mute">${x.kind=='in'?$t("винні нам"):$t("винні ми")}</span>`,esc(x.doc),num(x.amount)+' '+SY[x.cur],can('fin',2)?`<button class="s" data-a="pay" data-id="${ea(x.id)}">${$t("Оплачено")}</button>`:'']))}</section>
 <section><div class="row sp"><h2>${$t("Результат за полями")}</h2><label class="row mute">${$t("Загальні витрати ділити")} <select data-c="alloc" id="alloc" style="width:auto">${[['area',$t("за площею")],['rev',$t("за виручкою")],['none',$t("не ділити")]].map(a=>`<option value="${a[0]}" ${a[0]==S.alloc?'selected':''}>${a[1]}</option>`).join('')}</select></label></div>${table([[$t("Поле")],[$t("Виручка"),'n'],[$t("Прямі"),'n'],[$t("Загальні"),'n'],[$t("Прибуток"),'n'],[$t("Собівартість кг"),'n']],E.map(r=>[`${esc(r.f.name)}, ${esc(r.f.crop)}`,mon(r.rev),mon(r.direct),mon(r.gen),`<b class="${r.profit<0?'bad':''}">${mon(r.profit)}</b>`,r.kg?num(r.cost/r.kg/S.rates[S.cur],2)+' '+SY[S.cur]:'–']).concat(B.kg?[[$t("Закуплено у фермерів"),mon(B.rev),mon(B.cost),mon(0),`<b class="${B.rev<B.cost?'bad':''}">${mon(B.rev-B.cost)}</b>`,num(B.cost/B.kg/S.rates[S.cur],2)+' '+SY[S.cur]]]:[]))}<p class="mute" style="margin-top:8px">${$t("Виручка культури ділиться між її полями та закупленою ягодою за вагою, якщо в продажу не вказано поле.")}</p></section>
 <section><h2>${$t("Загальні витрати")}</h2>${bars(Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(c=>[c[0],c[1],'#a3154c']),mon)}</section>
 <section><div class="row sp"><h2>${$t("Операції")}</h2><button data-a="csv" data-id="tx">${$t("Копіювати таблицю")}</button></div>${table([[$t("Дата")],[$t("Операція")],[$t("Контрагент")],[$t("Оплата")],[$t("Сума"),'n'],[$t("Дії")]],t.sort((a,b)=>a.date<b.date?1:-1).map(x=>[fd(x.date),`<b>${esc(x.cat)}</b>${x.kg?'<br><span class="mute">'+esc(x.crop)+', '+num(x.kg)+(" "+$t("кг")+"</span>"):''}${x.capex?("<br><span class=\"mute\">"+$t("Інвестиція")+"</span>"):''}`,esc(x.who),`${x.pay=='cash'?$t("Готівка"):$t("Рахунок")}${x.doc?', № '+esc(x.doc):''}${x.paid?'':("<br><span class=\"bad\">"+$t("очікує")+"</span>")}`,`<b class="${x.kind=='in'?'ok':''}">${x.kind=='in'?'+':'−'}${num(x.amount)} ${SY[x.cur]}</b>${x.cur!='UAH'?("<br><span class=\"mute\">"+$t("курс")+" ")+num(x.rate,2)+'</span>':''}`,act('tx',x.id,'fin')]))}</section>`},
stock(){return head($t("Склад"),can('stock',2)?btn('mats',$t("Додати матеріал"),'p')+(can('fin',2)?btn('buy',$t("Записати закупівлю")):''):'')+`<section>${table([[$t("Матеріал")],[$t("Залишок"),'n'],...(money()?[[$t("Середня ціна"),'n']]:[]),[$t("Органічне виробництво")],[$t("Дії")]],S.mats.map(m=>[`<b>${esc(m.name)}</b>`,`<span class="${left(m.id)<0?'bad':''}">${num(left(m.id),1)} ${esc(m.unit)}</span>`,...(money()?[mon(matP(m.id))+' / '+esc(m.unit)]:[]),m.org?("<span class=\"ok\">"+$t("Дозвіл підтверджено")+"</span>"):("<span class=\"bad\">"+$t("Дозвіл не підтверджено")+"</span>"),can('stock',2)?`<button class="s" data-a="edit" data-k="mats" data-id="${ea(m.id)}">${$t("Змінити")}</button>`:'']))}<p class="mute" style="margin-top:12px">${$t("Матеріал списується, коли його вказують у роботі. Якщо дозвіл для органіки не підтверджено, програма попереджає перед записом. Статуси тут є прикладом: дозвіл перевіряє орган сертифікації.")}</p></section>`},
access(){const L=[$t("Немає"),$t("Бачить"),$t("Змінює")],own=!!me().owner;return head($t("Доступи"),btn('users',$t("Додати людину"),'p'))+`<p class="mute" style="margin-top:10px">${$t("Назву посади можна вписати будь-яку. Перевірте результат через «Дивитись як» угорі. Доступ до сум і фінансів видає лише власник.")}</p><section>${S.users.map(u=>{const lock=u.owner;return`<div class="user"><div class="row sp"><h3>${esc(u.name)} <span class="mute">${esc(u.pos)}</span></h3>${lock?("<span class=\"mute\">"+$t("Повний доступ")+"</span>"):`<span class="row"><button class="s" data-a="edit" data-k="users" data-id="${ea(u.id)}">${$t("Перейменувати")}</button><button class="s" data-a="del" data-k="users" data-id="${ea(u.id)}">${$t("Видалити")}</button></span>`}</div>${lock?'':`<div class="g" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">${Object.keys(MODS).map(k=>`<label>${$t(MODS[k])}<select id="p${esc(u.id)}${k}" data-c="perm" data-id="${ea(u.id)}" data-k="${k}" ${!own&&(k=='fin'||k=='access')?'disabled':''}>${L.map((l,i)=>`<option value="${i}" ${u.perm[k]==i?'selected':''}>${l}</option>`).join('')}</select></label>`).join('')}</div><div class="chips" style="margin-top:10px"><label><input type="checkbox" id="m${esc(u.id)}" data-c="money" data-id="${ea(u.id)}" ${u.money?'checked':''} ${own?'':'disabled'}>${$t("Бачить суми")}</label><label><input type="checkbox" id="o${esc(u.id)}" data-c="own" data-id="${ea(u.id)}" ${u.own?'checked':''}>${$t("Лише свої завдання")}</label></div><div class="chips"><b class="mute" style="align-self:center">${$t("Поля")}:</b>${allF().map(f=>`<label><input type="checkbox" id="f${esc(u.id+f.id)}" data-c="uf" data-id="${ea(u.id)}" data-k="${ea(f.id)}" ${u.fields=='all'||u.fields.includes(f.id)?'checked':''}>${esc(f.name)}</label>`).join('')}</div>`}</div>`}).join('')}</section>
 <div class="two"><section><h2>${$t("Модулі господарства")}</h2><div class="chips" style="flex-direction:column">${[['harvest',$t("Збір врожаю")],['fin',$t("Фінанси")],['intake',$t("Приймання від фермерів")],['crates',$t("Тара")],['stock',$t("Склад")],['gh',$t("Теплиці й овочі")]].map(m=>`<label><input type="checkbox" id="mod${m[0]}" data-c="mod" data-k="${m[0]}" ${S.mods[m[0]]?'checked':''}>${m[1]}</label>`).join('')}</div></section><section><h2>${$t("Курс для нових записів")}</h2><div class="g"><label>1 ${$t("EUR, грн")}<input id="rEUR" type="number" min="0.01" step="0.01" data-c="rate" data-k="EUR" value="${S.rates.EUR}"></label><label>1 ${$t("PLN, грн")}<input id="rPLN" type="number" min="0.01" step="0.01" data-c="rate" data-k="PLN" value="${S.rates.PLN}"></label></div><p class="mute" style="margin-top:8px">${$t("Старі операції зберігають свій курс.")}</p></section></div>${own?`<section><h2>${$t('Дані господарства')}</h2><div class="row">${S.fields.length?`<button data-a="clear">${$t('Очистити всі дані')}</button>`:`<button data-a="reset">${$t('Завантажити приклад')}</button>`}</div></section>`:''}`}
};
const ST=[...document.querySelectorAll('[data-t]')].map(e=>[e,e.textContent]);
function draw(){document.documentElement.lang=L;$('#lang').value=L;ST.forEach(([e,t])=>e.textContent=$t(t));if(typeof st!='undefined')stat();$('#glang').value=L;$('#who').textContent=Cloud.who()?.name||'';$('#crops').innerHTML=CROPS.map(c=>`<option>${esc(c)}</option>`).join('');const a=$('#as');a.innerHTML=S.users.map(u=>`<option value="${ea(u.id)}" ${u.id==me().id?'selected':''}>${esc(u.name)}</option>`).join('');
 const N=[['home',$t("Огляд")],...['fields','rot','plan','works','harvest','intake','crates','people','stock','fin','access','log'].map(k=>[k,MODS[k]]).filter(m=>can(m[0]))];if(!N.some(n=>n[0]==U.view))U.view='home';
 $('#nav').innerHTML=N.map(n=>`<button data-a="go" data-id="${n[0]}" ${n[0]==U.view?'aria-current="page"':''}>${$t(n[1])}</button>`).join('');$('#main').innerHTML=V[U.view]();$('#fab').hidden=!QUICK().length}
const QUICK=()=>[['crew',$t("Збір за працівниками"),'harvest'],['harvest',$t("Збір одним записом"),'harvest'],['intake',$t("Приймання від фермера"),'intake'],['moves',$t("Видачу або повернення тари"),'crates'],['works',$t("Роботу"),'works'],['sale',$t("Продаж"),'fin'],['cost',$t("Витрату"),'fin'],['buy',$t("Закупівлю на склад"),'fin'],['tasks',$t("Завдання в план"),'plan']].filter(q=>can(q[2],2)&&(q[0]!='buy'||on('stock')));

const fo=(all)=>[...(all?[['',$t("Усе господарство")]]:[]),...myF().map(f=>[f.id,$t(f.name)+' – '+$t(f.crop)+' '+$t(f.sort)])],CU=Object.keys(SY),PAY=[['cash','Готівка'],['inv','Переказ на рахунок']];
const D=()=>['date','Дата','date',today(),1],$m=()=>money()?[['amount','Сума','number','',1],['cur','Валюта',CU,'UAH'],['pay','Оплата',PAY,'cash'],['paid','Уже оплачено','check',true]]:[];
const CLS=[['','Без класу'],'A','B','C'],HV=()=>[['cls','Якість',CLS],['grade','Призначення',['Свіжа','На заморозку','На переробку','Брак']],['crate','Наша тара',[['','Не рахувати'],...S.crates.map(c=>[c.id,c.name])]],...(money()?[['rate','Ставка збору, грн','number',0],['by','Платити за',[['kg','кілограм'],['box','ящик']]],['paid','Уже виплачено','check',false]]:[])];
const PT=['picker','farmer','any'];
const FORMS={
 works:()=>['Робота',[D(),['field','Поле',fo(),'',1],['type','Вид роботи',WT],['people','Скільки людей','number',1],['days','Скільки днів','number',1],...$m(),...(on('stock')?[['mat','Матеріал',[['','Без матеріалу'],...S.mats.map(m=>[m.id,$t(m.name)+', '+$t(m.unit)+(m.org?'':(" ("+$t("органіку не підтверджено)")))])]],['qty','Кількість матеріалу','number',0]]:[]),['note','Примітка','text']]],
 harvest:()=>['Збір врожаю',[D(),['field','Поле',fo(),'',1],['person','Працівник (порожньо = усі разом)','picker'],['people','Скільки збирачів','number',1],['boxes','Кількість ящиків','number',0],['kg','Вага, кг','number','',1],...HV()]],
 crew:()=>['Збір за працівниками',[D(),['field','Поле',fo(),'',1],...HV()]],
 intake:()=>['Приймання від фермера',[D(),['time','Час','time',now()],['person','Фермер (нове ім’я додасться саме)','farmer','',1],['crop','Культура','crop','',1],['sort','Сорт, якщо потрібно','text'],['cls','Якість',CLS],['boxes','Кількість ящиків','number','',1],['crate','Чиї ящики',[['','Тара фермера'],...S.crates.map(c=>[c.id,($t("Наші")+": ")+$t(c.name)])]],['kg','Вага, кг','number','',1],...(money()?[['price','Ціна за 1 кг','number','',1],['cur','Валюта',CU,'UAH'],['pay','Оплата',PAY],['paid','Уже виплачено','check',false]]:[]),['note','Примітка','text']]],
 moves:()=>['Рух тари',[D(),['time','Час','time',now()],['kind','Дія',[['out','Видано людині'],['in','Здано на склад'],['lost','Втрачено або зламано'],['buy','Нова тара на склад']]],['person','Кому або від кого','any'],['crate','Тара',S.crates.map(c=>[c.id,c.name]),'',1],['qty','Кількість','number','',1],['note','Примітка','text']]],
 rot:()=>['Зміна на полі',[['field','Поле',fo(),'',1],['from','Починаючи з сезону',[...new Set([...Array(41)].map((_,i)=>cy()-25+i).concat(S.rot.map(r=>r.from)))].sort((a,b)=>a-b).map(y=>[y,String(y)]),cy()],['mode','Що буде',[['crop','Культура'],['rest','Простій, відновлення ґрунту']]],['crop','Культура','crop'],['sort','Сорт або сидерат','text'],['planted','Рік посадки','number',cy()],['prep','Нагадати про підготовку (дата)','date'],['note','Примітка','text']]],
 crates:()=>['Вид тари',[['name','Назва','text','',1]]],
 people:()=>['Людина',[['name','Ім’я та прізвище','text','',1],['kind','Хто це',[['picker','Збирач'],['farmer','Фермер, який здає ягоду']]],['phone','Телефон','text']]],
 sale:()=>['Продаж',[D(),['who','Покупець','text','',1],['crop','Культура',[...new Set(allF().map(f=>f.crop).filter(c=>c!=REST).concat(S.intake.filter(yr).map(x=>x.crop)))]],['field','Поле',[['','Не вказувати'],...fo()]],['kg','Вага, кг','number','',1],['amount','Сума','number','',1],['cur','Валюта',CU,'UAH'],['pay','Оплата',[['inv','За фактурою'],['cash','Готівкою']]],['doc','Номер фактури','text'],['due','Оплатити до','date'],['paid','Уже оплачено','check',false]]],
 cost:()=>['Витрата',[D(),['cat','Категорія',OUT],['who','Кому','text'],['field','Куди віднести',fo(1)],['amount','Сума','number','',1],['cur','Валюта',CU,'UAH'],['pay','Оплата',PAY],['doc','Номер рахунку','text'],['due','Оплатити до','date'],['paid','Уже оплачено','check',true],['capex','Інвестиція (будівництво, техніка, саджанці)','check',false],['note','Примітка','text']]],
 buy:()=>['Закупівля на склад',[D(),['mat','Матеріал',S.mats.map(m=>[m.id,$t(m.name)+', '+$t(m.unit)])],['qty','Кількість','number','',1],['who','Постачальник','text'],['amount','Сума','number','',1],['cur','Валюта',CU,'UAH'],['pay','Оплата',PAY],['doc','Номер рахунку','text'],['due','Оплатити до','date'],['paid','Уже оплачено','check',true]]],
 tasks:()=>['Завдання',[D(),['type','Вид роботи',WT],['field','Поле',fo(1)],['who','Відповідальний',S.users.map(u=>[u.id,u.name])],['note','Що зробити','text'],['rem','Нагадати за, днів','number',1],['rep','Повторювати',[['0','Ні'],['1','Щодня'],['3','Кожні 3 дні'],['7','Щотижня'],['14','Кожні 2 тижні']]]]],
 fields:()=>['Угіддя',[['name','Назва','text','',1],['kind','Тип',[['field','Поле'],...(S.mods.gh?[['gh','Теплиця']]:[])]],['area','Площа, га','number','',1],['crop','Початкова культура','crop','',1],['sort','Початковий сорт','text'],['year','Рік посадки','number',+today().slice(0,4)],...(S.mods.gh?[['cycle','Цикл вирощування (для теплиці)','text']]:[])]],
 mats:()=>['Матеріал',[['name','Назва','text','',1],['unit','Одиниця',['кг','т','л','шт']],['org','Дозвіл для органіки підтверджено','check',false]]],
 users:()=>['Доступ для людини',[['name','Ім’я','text','',1],['pos','Посада (будь-яка)','text','',1],...(me().owner?[['owner','Власник: повний доступ до всього','check',false]]:[])]]};
let ED=null;
function form(k,id,pre={}){let kind=k,o={...(k=='crew'&&{crate:S.crates[0]?.id}),...pre};if(id){const l=S[k];o={...l.find(x=>x.id==id)};if(k=='tx')kind=o.mat?'buy':o.kind=='in'?'sale':'cost'}
 const[t,fs]=FORMS[kind]();ED={k:kind,id};if(o.person)o.person=P(o.person)?.name||'';if(k=='rot'&&o.crop==REST){o.mode='rest';o.crop=''}
 $('#dlg').innerHTML=`<form><h2>${$t(t)}</h2><div class="g">${fs.map(([n,l0,ty,d,r])=>{const l=$t(l0),v=o[n]??d??'',i='x_'+n;if(ty=='check')return`<label class="c"><input type="checkbox" id="${i}" name="${n}" ${v?'checked':''}>${l}</label>`;
 if(Array.isArray(ty))return`<label>${l}<select id="${i}" name="${n}" ${r?'required':''}>${ty.map(x=>Array.isArray(x)?x:[x,x]).map(x=>`<option value="${ea(x[0])}" ${x[0]==v?'selected':''}>${esc(x[1])}</option>`).join('')}</select></label>`;
 return`<label class="${n=='note'?'full':''}">${l}<input id="${i}" name="${n}" type="${ty=='crop'||PT.includes(ty)?'text':ty}" ${ty=='crop'?'list="crops"':PT.includes(ty)?'list="ppl" autocomplete="off"':''} ${ty=='number'?'min="0" step="any" inputmode="decimal"':''} value="${ea(ty=='number'||ty=='date'||ty=='time'?v:$t(v))}" ${r?'required':''}></label>`}).join('')}</div>${kind=='crew'?crewT():''}<datalist id="ppl">${S.people.filter(p=>!fs.some(f=>f[2]=='farmer')||p.kind=='farmer').map(p=>`<option>${esc(p.name)}</option>`).join('')}</datalist><p id="tot" style="margin-top:12px;font-weight:700"></p><p class="bad" id="warn" role="alert" style="margin-top:12px"></p><div class="row" style="margin-top:6px"><button class="p">${$t("Зберегти")}</button><button type="button" data-a="close">${$t("Закрити")}</button>${id&&(k!='users')?`<button type="button" data-a="del" data-k="${k}" data-id="${ea(id)}">${$t("Видалити")}</button>${S.log.some(l=>l.rid==id)?`<button type="button" data-a="rlog" data-id="${ea(id)}">${$t("Історія запису")}</button>`:''}`:''}</div></form>`;
 if(!$('#dlg').open)$('#dlg').showModal();warn()}
const crewT=()=>`<table style="margin-top:16px"><thead><tr><th>${$t("Працівник")}</th><th>${$t("Ящики")}</th><th>${$t("Вага, кг")}</th></tr></thead><tbody>${[...S.people.filter(p=>p.kind=='picker').map(p=>[p.id,esc(p.name)]),...[1,2,3].map(i=>['n'+i,`<input id="x_nn${i}" name="nn${i}" placeholder="${$t("Новий працівник")}" aria-label="${$t("Новий працівник")} ${i}">`])].map(([i,n])=>`<tr><td>${n}</td>${['b_','k_'].map(q=>`<td><input id="x_${q+esc(i)}" name="${q+esc(i)}" type="number" min="0" step="any" inputmode="decimal" aria-label="${q=='b_'?$t("Ящики"):$t("Вага")}"></td>`).join('')}</tr>`).join('')}</tbody></table>`;
const crew=()=>[...document.querySelectorAll('#dlg [name^=k_]')].map(e=>{const i=e.name.slice(2),n=/^n[123]$/.test(i);return{id:n?'':i,name:n?$('#x_n'+i).value.trim():P(i)?.name,kg:+e.value||0,boxes:+$('#x_b_'+i).value||0,n}});
function warn(ev){if(!ED)return;const v=n=>$('#x_'+n)?.value,T=$('#tot');if(!T)return;$('#warn').textContent='';
 if(ED.k=='crew'){const c=crew(),b=sum(c,x=>x.boxes),k=sum(c,x=>x.kg),q=+v('rate')||0;T.textContent=`${$t("Разом")}: ${num(b)} ${$t("ящ.")}, ${num(k,1)} ${$t("кг")}${money()?(", "+$t("до оплати")+" ")+num((v('by')=='box'?b:k)*q)+(" "+$t("грн")):''}`}
 if(ED.k=='intake'){if(money()){if(ev&&['x_crop','x_cls','x_cur'].includes(ev.target.id)){const p=S.prices[uncrop(v('crop'))]?.[v('cls')];if(p)$('#x_price').value=+(p/S.rates[v('cur')]).toFixed(2)}T.textContent=($t("До виплати")+": ")+num((+v('kg')||0)*(+v('price')||0),2)+' '+SY[v('cur')]}const b=+v('boxes'),k=+v('kg');if(b&&k)T.textContent+=(T.textContent?'. ':'')+($t("На ящик")+": ")+num(k/b,1)+(" "+$t("кг"))}
 if(ED.k=='moves'){const p=who(v('person')),c=v('crate'),q=+v('qty')||0,o=ED.id&&S.moves.find(m=>m.id==ED.id);T.textContent=`${$t("На складі")}: ${num(free(c))}${p?`. ${$t(p.name)} ${$t("має")}: ${num(held(p.id,c))}`:''}`;
  if(!o&&v('kind')=='out'&&q>free(c))$('#warn').textContent=$t("На складі менше тари, ніж ви видаєте.");if(!o&&v('kind')=='in'&&p&&q>held(p.id,c))$('#warn').textContent=$t("Здають більше, ніж було видано.")}
 if(ED.k=='rot'){const x=v('mode')=='rest';$('#x_crop').closest('label').hidden=x;const pl=$('#x_planted');pl.closest('label').hidden=x;if(ev?.target==pl)pl.dataset.own=1;const f=S.fields.find(q=>q.id==v('field')),b=f&&at(f,+v('from')-1);if(ev&&!pl.dataset.own&&['x_crop','x_from','x_field','x_mode'].includes(ev.target.id))pl.value=b&&b.crop==uncrop(v('crop'))&&b.year<+v('from')?b.year:v('from');T.textContent=b?`${$t("У сезоні")} ${+v('from')-1} ${$t("на полі")}: ${$t(b.crop)}${b.crop==REST?'':', '+(+v('from')>b.year?nth(+v('from')-b.year):$t("ще не посаджено"))}. ${$t("Нове діятиме, доки ви не заплануєте наступну зміну.")}`:''}
 if(ED.k=='harvest'||ED.k=='crew'){const f=F(v('field'),(v('date')||U.year).slice(0,4));if(f?.crop==REST)$('#warn').textContent=$t("У цьому сезоні поле заплановано як простій.")}
 if(ED.k=='works')warnW()}
const who=n=>{n=(n||'').trim().toLowerCase();return n&&S.people.find(p=>p.name.toLowerCase()==n||$t(p.name).toLowerCase()==n)};
const mk=(n,k)=>{if(!n)return'';let p=who(n);if(!p){p={id:uid(),name:n,kind:k,phone:''};S.people.push(p)}return p.id};
const sm=o=>[o.date&&fd(o.date),o.from&&'з сезону '+o.from,F(o.field)?.name,P(o.person)?.name,MK[o.kind]||o.type||o.cat||o.name||o.crop,C(o.crate)?.name,o.qty&&num(o.qty,1)+' од.',o.boxes&&num(o.boxes)+' ящ.',o.kg&&num(o.kg,1)+' кг'].filter(Boolean).join(', ');
const dv=(d,v)=>PT.includes(d[2])?P(v)?.name||'':d[2]=='check'?(v?'так':'ні'):Array.isArray(d[2])?String([].concat(d[2].map(x=>Array.isArray(x)?x:[x,x]).find(x=>x[0]==v)||[0,v??''])[1]):d[2]=='date'?fd(v):String(v??'');
function lotV(key){const[d,f]=key.split('|'),A=S.harvest.filter(h=>h.date==d&&h.field==f);if(!A.length)return;$('#dlg').innerHTML=`<div class="in"><div class="row sp"><h2 style="margin:0">${esc(lot(A[0]))}</h2><button data-a="close">${$t("Закрити")}</button></div><p class="mute" style="margin:8px 0">${fd(d)}, ${fn(f)}. ${$t("Разом")} ${num(sum(A,h=>h.boxes||0))} ${$t("ящ.")}, ${num(sum(A,h=>h.kg))} ${$t("кг")}</p>${table([[$t("Хто")],[$t("Ящики"),'n'],[$t("Вага"),'n'],...(money()?[[$t("Оплата"),'n']]:[]),[$t("Дії")]],A.map(h=>[h.person?pn(h.person):($t("Разом")+", ")+num(h.people)+(" "+$t("збир.")),h.boxes?num(h.boxes):'–',num(h.kg,1)+(" "+$t("кг")),...(money()?[num(hp(h))+(" "+$t("грн"))+(h.paid?'':("<br><span class=\"bad\">"+$t("не виплачено")+"</span>"))]:[]),act('harvest',h.id,'harvest')]))}</div>`;if(!$('#dlg').open)$('#dlg').showModal()}
function personV(id){const p=P(id),m=money(),O=owe(id),J=[...mv().filter(x=>x.person==id&&!x.ref).map(x=>[x,$t(MK[x.kind])+': '+$t(C(x.crate)?.name||''),num(x.qty)+(" "+$t("шт.")),'']),...S.harvest.filter(x=>x.person==id).map(x=>[x,($t("Збір")+", ")+$t(F(x.field).name)+' '+$t(F(x.field,x.date.slice(0,4)).crop),num(x.boxes)+(" "+$t("ящ.")+", ")+num(x.kg,1)+(" "+$t("кг")),num(hp(x))+(" "+$t("грн"))+(x.paid?'':(", "+$t("не виплачено")))]),...S.intake.filter(x=>x.person==id).map(x=>[x,($t("Приймання")+", ")+$t(x.crop)+' '+$t(x.sort)+' '+x.cls,num(x.boxes)+(" "+$t("ящ.")+", ")+num(x.kg,1)+(" "+$t("кг")),num(ip(x))+' '+SY[x.cur]+(x.paid?'':(", "+$t("не виплачено")))])].sort((a,b)=>byT(a[0],b[0]));
 $('#dlg').innerHTML=`<div class="in"><div class="row sp"><h2 style="margin:0">${esc(p.name)}</h2><button data-a="close">${$t("Закрити")}</button></div><p class="mute">${p.kind=='farmer'?$t("Фермер"):$t("Збирач")}${p.phone?', '+esc(p.phone):''}</p><div class="kpi"><div><b>${num(held(id))}</b><span>${$t("тари не здано")}</span></div><div><b>${num(sum(J,j=>j[0].kg||0))} ${$t("кг")}</b><span>${$t("здано ягоди за весь час")}</span></div>${m?`<div><b class="${O?'bad':''}">${mon(O)}</b><span>${$t("до виплати")}</span></div>`:''}</div><div class="row" style="margin:16px 0">${can('crates',2)?`<button class="p" data-a="new" data-k="moves" data-m="out" data-p="${ea(id)}">${$t("Видати тару")}</button><button data-a="new" data-k="moves" data-m="in" data-p="${ea(id)}">${$t("Прийняти тару")}</button>`:''}${m&&O&&can(p.kind=='farmer'?'intake':'harvest',2)?`<button data-a="payp" data-id="${ea(id)}">${$t("Позначити все виплаченим")}</button>`:''}</div>${table([[$t("Коли")],[$t("Що")],[$t("Скільки")],...(m?[[$t("Сума"),'n']]:[])],J.map(j=>[fd(j[0].date)+' '+esc(j[0].time||''),esc(j[1]),j[2],...(m?[j[3]]:[])]))}</div>`;if(!$('#dlg').open)$('#dlg').showModal()}
function warnW(){const m=M($('#x_mat')?.value),q=+$('#x_qty')?.value||0;let s='';if(m&&!m.org)s=($t("Для")+" «")+$t(m.name)+("» "+$t("не підтверджено дозвіл в органічному виробництві. Перевірте перед використанням.")+" ");
 if(m&&q>left(m.id)+(ED.id&&S.works.find(w=>w.id==ED.id)?.mat==m.id?S.works.find(w=>w.id==ED.id).qty:0))s+=$t("На складі менше, ніж ви списуєте.");$('#warn').textContent=s}
const LIST={sale:'tx',cost:'tx',buy:'tx'};
function submit(f){const k=ED.k,l=LIST[k]||k,o={};for(const e of f.elements)if(e.name)o[e.name]=e.type=='checkbox'?e.checked:e.type=='number'?+e.value||0:e.value.trim();
 const old=ED.id&&S[l].find(x=>x.id==ED.id);if(typeof o.crop=='string')o.crop=uncrop(o.crop);if(old)for(const n in o)if(typeof o[n]=='string'&&n!='person'&&o[n]==$t(old[n]))o[n]=old[n];const bad=m=>$('#warn').textContent=m;
 if(k=='moves'){if(!(o.qty>0))return bad($t("Вкажіть кількість більше нуля."));if((o.kind=='out'||o.kind=='in')&&!o.person)return bad($t("Вкажіть, кому видано або хто здав."));if(o.kind=='buy')o.person=''}
 if((k=='harvest'||k=='intake')&&!(o.kg>0))return bad($t("Вкажіть вагу більше нуля."));
 if(k=='rot'){o.from=+o.from;if(o.mode=='rest'){o.crop=REST;o.planted=o.from}else if(!(o.planted>=1900&&o.planted<=2200))return bad($t('Вкажіть рік посадки чотирма цифрами.'));else if(o.planted>o.from)return bad($t('Рік посадки не може бути пізнішим за сезон.'));if(!o.crop)return bad($t("Вкажіть культуру або виберіть простій."));if(S.rot.some(x=>x.field==o.field&&x.from==o.from&&x.id!=ED.id))return bad($t("На цей сезон для поля вже є зміна. Відкрийте її в таблиці."))}
 if('time'in o&&!o.time)o.time=now();
 if(k=='crew'){const c=crew().filter(x=>x.kg||x.boxes);if(!c.length)return bad($t("Впишіть ящики й вагу хоча б одному працівнику."));if(c.some(x=>!x.kg||!x.name))return bad($t("У кожному заповненому рядку потрібні ім’я та вага."));
  const b={date:o.date,field:o.field,cls:o.cls,grade:o.grade,crate:o.crate,rate:o.rate||0,by:o.by||'kg',paid:!!o.paid,people:1};$('#dlg').close();
  commit(()=>{c.forEach(x=>S.harvest.push({id:uid(),...b,person:x.id||mk(x.name,'picker'),boxes:x.boxes,kg:x.kg}));U.year=o.date.slice(0,4)},'Збережено.','',{a:'Створено: збір за працівниками',t:fd(o.date)+', '+F(o.field).name+': '+c.map(x=>x.name+', '+x.boxes+' ящ., '+x.kg+' кг').join('; ')});return}
 if(k=='intake'&&!old&&!money())Object.assign(o,{price:S.prices[o.crop]?.[o.cls]||0,cur:'UAH',rate:1,pay:'cash',paid:false});
 if(o.cur)o.rate=old&&old.cur==o.cur?old.rate:S.rates[o.cur];if(k=='works'&&!old&&!money())Object.assign(o,{amount:0,cur:'UAH',rate:1,pay:'cash',paid:false});if(k=='harvest'&&!old&&!money())Object.assign(o,{rate:0,paid:false});
 if(k=='sale'){o.kind='in';o.cat=o.pay=='cash'?'Продаж готівкою':'Продаж за фактурою'}if(k=='cost'||k=='buy')o.kind='out';if(k=='buy')o.cat='Матеріали на склад';if(k=='tasks'){o.rep=+o.rep;if(!old)o.done=false}
 if(k=='users'&&!old)Object.assign(o,{perm:{fields:1,rot:0,plan:1,works:0,harvest:0,fin:0,stock:0,access:0,intake:0,crates:0,people:0,log:0},money:false,own:true,fields:[]});if(k=='users'&&o.owner)Object.assign(o,{perm:Object.fromEntries(Object.keys(MODS).map(m=>[m,2])),money:true,own:false,fields:'all'});
 const id=ED.id,task=ED.task;const def=uk(()=>FORMS[k]()),nid=id||uid(),X={id:nid,l};$('#dlg').close();commit(()=>{if('person'in o)o.person=mk(o.person,k=='intake'?'farmer':'picker');const pr=old&&{...old};if(old)Object.assign(old,o);else S[l].push({id:nid,...o});uk(()=>{const z=S[l].find(x=>x.id==nid);if(k=='rot'&&o.prep&&o.prep!=pr?.prep)S.tasks.push({id:uid(),date:o.prep,type:'Інше',field:o.field,who:U.as,note:'Підготувати поле до сезону '+o.from+': '+o.crop.toLowerCase(),rem:14,rep:0,done:false});X.a=(old?'Змінено: ':'Створено: ')+def[0].toLowerCase();X.t=sm(z);if(old)X.d=def[1].filter(d=>dv(d,pr[d[0]])!=dv(d,z[d[0]])).map(d=>[d[0],d[1].replace(/ \(.*/,''),dv(d,pr[d[0]]),dv(d,z[d[0]])])});if(o.date&&l!='tasks')U.year=o.date.slice(0,4);if(l=='tasks')U.m=o.date.slice(0,7)},'Збережено.','',X)}
function detail(id){const f=F(id),r=econ().find(x=>x.f.id==id),J=[...(can('works')?S.works.filter(w=>w.field==id&&yr(w)).map(w=>[w.date,$t(w.type)+(w.note?': '+$t(w.note):''),num(w.people)+' × '+num(w.days,1)+(" "+$t("дн.")),money()?num(w.amount)+' '+SY[w.cur]:'']):[]),...(can('harvest')?S.harvest.filter(h=>h.field==id&&yr(h)).map(h=>[h.date,($t("Збір")+", ")+$t(h.grade)+(h.person?', '+$t(P(h.person)?.name):''),num(h.kg)+(" "+$t("кг")),money()?num(hp(h))+(" "+$t("грн")):'']):[])].sort((a,b)=>a[0]<b[0]?1:-1);
 $('#dlg').innerHTML=`<div class="in"><div class="row sp"><h2 style="margin:0">${esc(f.name)}: ${cs(f)}</h2><button data-a="close">${$t("Закрити")}</button></div><p class="mute" style="margin-top:8px">${num(f.area,2)} ${$t("га")}, ${f.crop==REST?$t("простій з сезону"):$t("посаджено")} ${esc(f.year)}. ${$t("Сезон")} ${esc(U.year)}.${nxt(id)?(" <b>"+$t("Далі")+": ")+nxt(id)+'.</b>':''}</p><div class="kpi">${can('harvest')?`<div><b>${num(r.kg/1000,1)} ${$t("т")}</b><span>${$t("зібрано")}, ${num(f.area?r.kg/f.area/1000:0,1)} ${$t("т/га")}</span></div>`:''}${money()?`<div><b>${mon(r.cost)}</b><span>${$t("витрати")}</span></div><div><b>${r.kg?num(r.cost/r.kg/S.rates[S.cur],2)+' '+SY[S.cur]:'–'}</b><span>${$t("собівартість 1 кг")}</span></div>`:''}</div><div class="row" style="margin:16px 0">${can('works',2)?`<button class="p" data-a="new" data-k="works" data-f="${ea(id)}">${$t("Записати роботу")}</button>`:''}${can('harvest',2)?`<button data-a="new" data-k="harvest" data-f="${ea(id)}">${$t("Записати збір")}</button>`:''}</div>${table([[$t("Дата")],[$t("Що зроблено")],[$t("Обсяг")],...(money()?[[$t("Вартість"),'n']]:[])],J.map(j=>[fd(j[0]),esc(j[1]),j[2],...(money()?[j[3]]:[])]))}</div>`;if(!$('#dlg').open)$('#dlg').showModal()}
function csv(k){const m=money(),R=k=='works'?[[$t("Дата"),$t("Поле"),$t("Робота"),$t("Людей"),$t("Днів"),$t("Матеріал"),$t("Кількість"),...(m?[$t("Сума"),$t("Валюта")]:[]),$t("Примітка")],...S.works.filter(w=>yr(w)&&okF(w.field)).map(w=>[fd(w.date),F(w.field).name,w.type,w.people,w.days,M(w.mat)?.name||'',w.qty||'',...(m?[w.amount,w.cur]:[]),w.note])]:k=='harvest'?[[$t("Дата"),$t("Поле"),$t("Культура"),$t("Сорт"),$t("Призначення"),$t("Клас"),$t("Працівник"),$t("Ящики"),$t("Кг"),$t("Збирачів"),...(m?[$t("Оплата, грн")]:[])],...S.harvest.filter(h=>yr(h)&&okF(h.field)).map(h=>[fd(h.date),F(h.field).name,F(h.field).crop,F(h.field).sort,h.grade,h.cls||'',P(h.person)?.name||$t("Разом"),h.boxes||'',h.kg,h.people,...(m?[hp(h)]:[])])]:k=='intake'?[[$t("Дата"),$t("Час"),$t("Фермер"),$t("Культура"),$t("Сорт"),$t("Клас"),$t("Ящики"),$t("Кг"),...(m?[$t("Ціна"),$t("Сума"),$t("Валюта"),$t("Виплачено")]:[])],...S.intake.filter(yr).map(x=>[fd(x.date),x.time,P(x.person)?.name,x.crop,x.sort,x.cls,x.boxes,x.kg,...(m?[x.price,ip(x),x.cur,x.paid?$t("так"):$t("ні")]:[])])]:k=='moves'?[[$t("Дата"),$t("Час"),$t("Дія"),$t("Людина"),$t("Тара"),$t("Кількість"),$t("Примітка")],...mv().filter(yr).map(x=>[fd(x.date),x.time||'',MK[x.kind],P(x.person)?.name||'',C(x.crate)?.name,x.qty,x.note])]:[[$t("Дата"),$t("Тип"),$t("Категорія"),$t("Контрагент"),$t("Сума"),$t("Валюта"),$t("Курс"),$t("Оплата"),$t("Документ"),$t("Оплачено")],...S.tx.filter(yr).map(t=>[fd(t.date),t.kind=='in'?$t("Дохід"):$t("Витрата"),t.cat,t.who,t.amount,t.cur,t.rate,t.pay=='cash'?$t("Готівка"):$t("Рахунок"),t.doc||'',t.paid?$t("так"):$t("ні")])];
 navigator.clipboard.writeText(R.map(r=>r.map(c=>String($t(c)??'').replace(/[\t\n]/g,' ')).join('\t')).join('\n')).then(()=>{$('#toast').textContent=$t("Скопійовано. Вставте в Excel або Google Таблиці.")},()=>{$('#toast').textContent=$t("Браузер не дозволив копіювання.")});clearTimeout(tt);tt=setTimeout(()=>$('#toast').innerHTML='',5000)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const{a,k,id}=b.dataset;
 if(a=='go'){U.view=id;draw();scrollTo(0,0)}if(a=='yrs'){U.rs=(U.rs||cy())+ +id;draw()}if(a=='seas'){U.year=id;draw()}
 if(a=='cell'){const c=S.rot.find(x=>x.field==id&&x.from==+b.dataset.y),f=F(id,b.dataset.y);if(c)form('rot',c.id);else form('rot',null,{field:id,from:+b.dataset.y,crop:f.crop==REST?'':f.crop,sort:f.crop==REST?'':f.sort,planted:f.crop!=REST&&f.year<=+b.dataset.y?f.year:+b.dataset.y})}
 if(a=='new')form(k,null,{...(b.dataset.f&&{field:b.dataset.f}),...(b.dataset.m&&{kind:b.dataset.m}),...(b.dataset.p&&{person:b.dataset.p}),...(b.dataset.r&&{crate:b.dataset.r}),...(b.dataset.q&&{qty:b.dataset.q})});if(a=='edit')form(k,id);if(a=='close')$('#dlg').close();if(a=='field')detail(id);if(a=='lot')lotV(id);if(a=='person')personV(id);
 if(a=='rlog')$('#dlg').innerHTML=`<div class="in"><div class="row sp"><h2 style="margin:0">${$t("Історія запису")}</h2><button data-a="close">${$t("Закрити")}</button></div>${logT(S.log.map((l,i)=>[l,i]).filter(x=>x[0].rid==id).reverse())}</div>`;
 if(a=='restore'){const l=S.log[+id];commit(()=>S[l.l].push(l.o),'Повернуто.','',{a:'Повернуто запис',t:l.t,id:l.o.id,l:l.l})}
 if(a=='payp'){$('#dlg').close();const t=uk(()=>mon(owe(id)));commit(()=>S.harvest.concat(S.intake).forEach(x=>{if(x.person==id)x.paid=true}),'Позначено як виплачене.','',{a:'Виплачено',t:P(id).name+(money()?', '+t:'')})}if(a=='csv')csv(id);
 if(a=='mon'){const[y,m]=U.m.split('-').map(Number);U.m=iso(new Date(y,m-1+ +id,1)).slice(0,7);U.year=U.m.slice(0,4);draw()}
 if(a=='pay')commit(()=>S.tx.find(t=>t.id==id).paid=true,'Позначено як оплачене.','',{a:'Оплачено',t:uk(()=>sm(S.tx.find(t=>t.id==id))),id,l:'tx'});
 if(a=='del'){if(k=='fields'&&(S.works.some(w=>w.field==id)||S.harvest.some(h=>h.field==id)||S.tx.some(t=>t.field==id)||S.tasks.some(t=>t.field==id)||S.rot.some(t=>t.field==id))||(k=='people'||k=='crates')&&mv().concat(S.harvest,S.intake).some(x=>x[k=='people'?'person':'crate']==id)||k=='mats'&&(S.works.some(w=>w.mat==id)||S.tx.some(t=>t.mat==id))){$('#warn').textContent=$t("Видалити не можна: є пов’язані записи.");return}if($('#dlg').open)$('#dlg').close();{const o=S[k].find(x=>x.id==id),tx=uk(()=>sm(o));commit(()=>S[k]=S[k].filter(x=>x.id!=id),'Видалено.','',{a:'Видалено запис',t:tx,id,l:k,o})}}
 if(a=='undo'&&prev){const L=S.log;S=JSON.parse(prev);S.log=L;lg('Останню дію скасовано');prev=null;save();draw();$('#toast').innerHTML=''}
 if(a=='log'){const t=S.tasks.find(x=>x.id==id);$('#toast').innerHTML='';form('works',null,{type:t.type,field:t.field,note:t.note})}
 if(a=='reset')!S.fields.length&&commit(()=>{const L=S.log;S=mig(seed());S.log=L;U.as='u1'},'Приклад завантажено.');
 if(a=='clear'){$('#dlg').innerHTML=`<div class="in"><h2>${$t('Очистити дані для всіх користувачів?')}</h2><p>${$t('Зникнуть поля, роботи, збір, приймання, тара, люди, фінанси, склад, план і сезони. Історія змін залишиться.')}</p><div class="row"><button class="p" data-a="clear2">${$t('Так, очистити')}</button><button data-a="close">${$t('Закрити')}</button></div></div>`;$('#dlg').showModal()}
 if(a=='clear2'){$('#dlg').close();commit(()=>{S={...blank(),users:S.users.map(x=>({...x,fields:x.fields=='all'?'all':[]})),log:S.log,mods:S.mods,rates:S.rates}},'Дані очищено.')}
 if(a=='logout'){if(Cloud.pending()){toast('Спершу дочекайтеся зв’язку: на пристрої є незбережені записи.');return}Cloud.logout()}});
$('#fab').onclick=()=>{$('#dlg').innerHTML=`<div class="in"><h2>${$t("Що записати?")}</h2><div class="g">${QUICK().map(q=>btn(q[0],q[1])).join('')}</div><p style="margin:14px 0 0"><button data-a="close">${$t("Закрити")}</button></p></div>`;$('#dlg').showModal()};
document.addEventListener('submit',e=>{if(e.target.id=='gform')return;e.preventDefault();submit(e.target)});document.addEventListener('input',e=>{if(e.target.closest('#dlg'))warn(e)});
document.addEventListener('change',e=>{const t=e.target,{c,id,k}=t.dataset;if(t.id=='lang'||t.id=='glang'){L=t.value;try{localStorage.setItem('zy-lang',L)}catch(e){}$('#toast').innerHTML='';if(msg)$('#gmsg').textContent=$t(msg);draw();return}if(t.id=='as'){U.as=t.value;draw();return}if(!c)return;const u=S.users.find(x=>x.id==id);
 if(c=='year'||c=='hd'){U[c]=t.value;if(c=='year')U.m=t.value+U.m.slice(4);draw()}if(c=='price'){const o=S.prices[k]?.[id]||'';commit(()=>{(S.prices[k]=S.prices[k]||{})[id]=+t.value||0},'Ціну змінено.','',{a:'Змінено ціну приймання',t:k+', клас '+id,d:[['price','Ціна',String(o),t.value]]})}if(c=='cur'||c=='alloc'){S[c]=t.value;save();draw()}
 if(c=='done'){const x=S.tasks.find(y=>y.id==id),v=t.checked;commit(()=>{x.done=v;if(v&&x.rep)S.tasks.push({...x,id:uid(),done:false,date:plus(x.rep,x.date)})},v?'Зроблено.':'Повернуто в план.',v&&can('works',2)&&x.field?`<button data-a="log" data-id="${ea(id)}">${$t("Записати витрати")}</button>`:'',{a:v?'Завдання зроблено':'Завдання повернуто в план',t:uk(()=>sm(x)),id,l:'tasks'})}
 if(c=='perm')commit(()=>u.perm[k]=+t.value,'Доступ змінено.','',{a:'Змінено доступ',t:u.name+(MODS[k]?', '+MODS[k]:'')});if(c=='money'||c=='own')commit(()=>u[c]=t.checked,'Доступ змінено.','',{a:'Змінено доступ',t:u.name+(MODS[k]?', '+MODS[k]:'')});
 if(c=='uf')commit(()=>{let l=u.fields=='all'?S.fields.map(f=>f.id):u.fields;u.fields=t.checked?[...l,k]:l.filter(x=>x!=k)},'Доступ змінено.','',{a:'Змінено доступ',t:u.name+(MODS[k]?', '+MODS[k]:'')});
 if(c=='rate'){if(+t.value>0)commit(()=>S.rates[k]=+t.value,'Курс змінено.');else draw()}
 if(c=='mod')commit(()=>{S.mods[k]=t.checked?1:0;if(k=='gh'&&t.checked&&!S.fields.some(f=>f.kind=='gh'))S.fields.push({id:'g1',name:'Теплиця 1',crop:'Томат',sort:'приклад',area:.2,year:2027,kind:'gh',cycle:'Цикл 1, лютий–липень'})},'Модулі змінено.')});
let stale=false,msg='',st=['',0];
const gate=(t,form)=>{document.body.classList.add('locked');$('#gate').hidden=false;$('#gmsg').textContent=t?$t(t):'';$('#gform').hidden=!form;msg=t};
const ERR={wrong:'Неправильний логін або пароль.',offline:'Немає зв’язку. Перевірте інтернет і спробуйте ще раз.',many:'Забагато спроб. Зачекайте кілька хвилин.',noaccess:'Цей користувач не має доступу до господарства.',unset:'Базу даних ще не підключено.'};
const show=q=>{if(q=='ok'){document.body.classList.remove('locked');$('#gate').hidden=true;$('#gpass').value='';$('#gpass').type='password';$('#gshow').checked=false;draw()}else gate(ERR[q]||'',q!='unset')};
function stat(){const[a,n]=st;$('#sync').textContent=$t('Тестовий пілот.')+' '+(a=='ok'?$t('Усі зміни збережено.'):a=='offline'?$t('Немає зв’язку. Записи чекають на цьому пристрої')+': '+n:a=='error'?$t('Не вдалося зберегти. Спробуємо ще раз. Чекають записів')+': '+n:$t('Зберігаємо…'));$('#sync').dataset.s=a}
const redraw=()=>{const f=document.activeElement;if($('#dlg').open||f&&/INPUT|SELECT|TEXTAREA/.test(f.tagName)&&$('#main').contains(f)){stale=true;return}stale=false;draw()};
$('#dlg').addEventListener('close',()=>stale&&setTimeout(redraw));document.addEventListener('focusout',()=>stale&&setTimeout(redraw,50));
$('#gshow').addEventListener('change',e=>$('#gpass').type=e.target.checked?'text':'password');
$('#gform').addEventListener('submit',async e=>{e.preventDefault();e.stopPropagation();const b=$('#gbtn');b.disabled=true;$('#gmsg').textContent=$t('Завантаження…');let q;try{q=await Cloud.login($('#gname').value,$('#gpass').value)}catch(x){q='offline'}b.disabled=false;show(q)});
gate('Завантаження…',false);draw();
Cloud.open({get:()=>S,blank,load:x=>{S=x||blank()},status:(a,n)=>{st=[a,n];stat()},denied:()=>show('noaccess'),
 changed(lost,own){if(!own){prev=null;$('#toast').innerHTML=''}
  if(lost.length){const real=lost.filter(x=>x[0]=='conflict'),L=(real.length?real:lost).map(x=>uk(()=>sm(x[1]))).filter(Boolean).slice(0,3).join('; ');if(real.length){lg('Не збережено через зміну іншого користувача',{t:L});Cloud.changed()}
   $('#toast').textContent=$t(real.length?'Запис уже змінив хтось інший. Показано його версію, вашу зміну не збережено':'Немає дозволу на цю зміну')+': '+TL(L);clearTimeout(tt);tt=setTimeout(()=>$('#toast').innerHTML='',15000)}
  redraw()}}).then(show,()=>show('offline'));
if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
