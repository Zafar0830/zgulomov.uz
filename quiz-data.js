// ============================================================================
// NETADMIN TROUBLESHOOTING QUIZ POOL (100 REAL-WORLD SCENARIOS)
// opts[0] is always the correct answer; UI dynamically shuffles options.
// ============================================================================
window.NETLAB_QUIZ_POOL = [
  {
    fault: 'router',
    uz: { q: "Xodim 192.168.1.39 ga ping beryapti — javob bor, lekin brauzerda 'zgulomov.uz' ochilmayapti. Muammo nimada?", opts: ["DNS server (53-port) yoki domen resolving xatosi", "Kompyuter quvvat bloki kuygan", "Monitor kabeli chiqqan", "Switchda PoE yo'q"], exp: "IP manzilga ping o'tsa tarmoq ishlayapti, faqat domen nomini IP ga aylantiruvchi DNS da muammo bor." },
    ru: { q: "Пинг до 192.168.1.39 идёт, но сайт 'zgulomov.uz' в браузере не открывается. В чём причина?", opts: ["Ошибка DNS-сервера (порт 53) или резолвинга", "Сгорел блок питания ПК", "Отошёл кабель монитора", "Нет PoE на свиче"], exp: "Раз IP доступен по ping, сеть работает — DNS не преобразует домен в IP." },
    en: { q: "Ping to 192.168.1.39 works, but 'zgulomov.uz' fails to load in browsers. What is the issue?", opts: ["DNS server (port 53) or name resolution failure", "PC power supply died", "Monitor cable unplugged", "Switch PoE disabled"], exp: "Raw IP reachability proves L3 works; DNS resolution is failing." }
  },
  {
    fault: 'pc',
    uz: { q: "Kompyuter tarmoqdan IP ololmadi va o'ziga '169.254.x.x' (APIPA) manzil qo'yib oldi. Nimani tekshirasiz?", opts: ["DHCP server holatini va mijoz bilan aloqani", "Monitor yorqinligini", "HTTPS sertifikat muddatini", "Printer kartrijini"], exp: "169.254.x.x manzili DHCP serverdan javob kelmaganda OS tomonidan avtomatik beriladi." },
    ru: { q: "ПК получил адрес 169.254.x.x (APIPA) вместо корпоративной подсети. Что проверить?", opts: ["Работу DHCP-сервера и доступность L2 до него", "Яркость монитора", "Срок HTTPS-сертификата", "Картридж принтера"], exp: "Адрес APIPA (169.254.0.0/16) назначается ОС, когда DHCP-сервер недоступен." },
    en: { q: "A workstation got a '169.254.x.x' (APIPA) address. What should you inspect?", opts: ["DHCP server availability and L2 connectivity", "Monitor brightness", "HTTPS certificate expiry", "Printer toner"], exp: "APIPA addresses mean the client received no DHCPOFFER from any DHCP server." }
  },
  {
    fault: 'router',
    uz: { q: "Bino ichidagi 192.168.10.x kompyuterlar bir-birini ko'radi, lekin internetga va boshqa tarmoqqa chiqolmayapti. Sabab?", opts: ["Default Gateway manzili noto'g'ri yoki ko'rsatilmagan", "Klaviatura tili almashgan", "Switchda LED chiroq o'chgan", "USB port ishlamayapti"], exp: "Ichki tarmoqdan tashqariga chiqish uchun Default Gateway (Router IP) to'g'ri kiritilishi shart." },
    ru: { q: "ПК в 192.168.10.x видят друг друга, но нет выхода в интернет и другие подсети. Причина?", opts: ["Неверно задан или отсутствует Default Gateway", "Сбита раскладка клавиатуры", "Не горит LED на свиче", "Не работает USB-порт"], exp: "Без корректного шлюза по умолчанию трафик не может уйти за пределы локальной подсети." },
    en: { q: "Hosts in 192.168.10.x reach each other locally, but cannot reach the Internet or other subnets. Why?", opts: ["Missing or wrong Default Gateway", "Wrong keyboard layout", "Switch LED off", "Broken USB port"], exp: "Traffic leaving the local subnet must be forwarded to the Default Gateway router." }
  },
  {
    fault: 'switch',
    uz: { q: "Tarmoqda 2 ta qurilmaga bir xil '192.168.1.50' IP qo'yilgani uchun ulanish uzilib-uzilib ishlayapti. Bu nima?", opts: ["IP Conflict (ARP jadvali to'qnashuvi)", "DNS Cache zaharlanishi", "BGP Loop", "SSL Handshake xatosi"], exp: "Ikki qurilmada bitta IP bo'lganda ARP so'rovlariga ikkalasi ham javob berib paketlarni chalg'itadi." },
    ru: { q: "Связь то появляется, то пропадает из-за одинакового IP 192.168.1.50 на двух хостах. Что это?", opts: ["IP Conflict (конфликт ARP-таблицы)", "Отравление кэша DNS", "Петля BGP", "Ошибка SSL Handshake"], exp: "Оба устройства отвечают на ARP-запросы одного IP, разрывая трафик." },
    en: { q: "Connectivity flaps because two devices share IP '192.168.1.50'. What is happening?", opts: ["IP Conflict (ARP contention)", "DNS cache poisoning", "BGP route flap", "TLS handshake error"], exp: "Two MAC addresses answering ARP for the same IP cause intermittent packet drops." }
  },
  {
    fault: 'router',
    uz: { q: "VPN tunnel orqali kichik ping o'tadi, lekin katta fayllar va veb-sahifalar qotib qoladi. Qaysi parametr aybdor?", opts: ["MTU hajmi katta (fragmentatsiya / PMTUD bloklangan)", "RAM tezligi past", "MAC manzil qisqa", "SNMP versiyasi eski"], exp: "VPN qo'shimcha sarlavha qo'shadi; MTU (masalan 1400/1380) pasaytirilmasa katta paketlar tushib qoladi." },
    ru: { q: "Через VPN мелкий ping идёт, но сайты и крупные файлы зависают. Какой параметр виноват?", opts: ["Завышенный MTU (блокировка PMTUD / фрагментация)", "Медленная ОЗУ", "Короткий MAC-адрес", "Старая версия SNMP"], exp: "Инкапсуляция VPN уменьшает полезный размер кадра; при высоком MTU крупные пакеты отбрасываются." },
    en: { q: "Small pings succeed over VPN, but web pages and file transfers stall. What is the culprit?", opts: ["MTU too high (fragmentation / blocked PMTUD)", "Slow RAM", "Short MAC address", "Old SNMP version"], exp: "VPN overhead shrinks the effective payload; oversized frames get dropped." }
  },
  {
    fault: 'pc',
    uz: { q: "Kompyuterning tarmoq maskasi '/24' (255.255.255.0) o'rniga '/25' (255.255.255.128) qilib qo'yilgan. 192.168.1.20 ga ulangan host nega 192.168.1.200 ni ko'rmaydi?", opts: ["Maska tor bo'lgani uchun .200 ni boshqa tarmoq deb o'ylaydi", "Ethernet kabeli teskari ulangan", "DNS o'chirilgan", "HTTPS ishlamayapti"], exp: "/25 maska tarmoqni .0-.127 va .128-.255 ga bo'ladi, shu sabab .20 .200 ga to'g'ridan-to'g'ri ARP yubormaydi." },
    ru: { q: "На хосте 192.168.1.20 стоит маска /25 вместо /24. Почему он не видит 192.168.1.200?", opts: ["Из-за узкой маски .200 считается другой подсетью", "Перевёрнут кабель", "Отключён DNS", "Не работает HTTPS"], exp: "Маска /25 делит сеть на 0-127 и 128-255, хост шлёт пакеты на шлюз вместо локального ARP." },
    en: { q: "Host 192.168.1.20 has subnet mask /25 instead of /24. Why can't it talk directly to 192.168.1.200?", opts: ["The narrower /25 mask treats .200 as a different subnet", "Cable is reversed", "DNS is disabled", "HTTPS is down"], exp: "/25 splits .0-.127 and .128-.255 into separate subnets." }
  },
  {
    fault: 'router',
    uz: { q: "Ikkita ofis orasidagi OSPF qo'shniligi 'EXSTART/EXCHANGE' holatida qotib qoldi. Eng ko'p uchraydigan sabab?", opts: ["Ikki tarafdagi interfeyslarda MTU qiymati turlicha", "Tizim soati 1 soat farq qiladi", "BGP AS raqami yo'q", "Wi-Fi kanali band"], exp: "OSPF DD paketlari almashinishida ikkala router interfeysining MTU qiymati bir xil bo'lishi shart." },
    ru: { q: "Соседство OSPF между двумя роутерами зависло в состоянии EXSTART/EXCHANGE. Частая причина?", opts: ["Разный MTU на интерфейсах сторон", "Время отличается на 1 час", "Нет номера AS BGP", "Занят канал Wi-Fi"], exp: "В фазе EXSTART OSPF проверяет совпадение MTU на обоих интерфейсах." },
    en: { q: "OSPF adjacency between two routers is stuck in EXSTART/EXCHANGE. Most likely cause?", opts: ["MTU mismatch between the two router interfaces", "Clock skew by 1 hour", "Missing BGP AS number", "Congested Wi-Fi channel"], exp: "OSPF requires matching interface MTU values during Database Description exchange." }
  },
  {
    fault: 'router',
    uz: { q: "BGP sessiyasi 'Active' holatida turibdi va 'Established' ga o'tmayapti. Nimani tekshirish kerak?", opts: ["TCP 179-port ochiqligini, peer IP va AS raqamini", "UDP 53-portni", "ICMP TTL=1 ni", "VLAN 10 nomini"], exp: "BGP TCP 179-port orqali ishlaydi; Active holat BGP ulanishga urinayotgani, lekin peer javob bermayotganini bildiradi." },
    ru: { q: "Сессия BGP застряла в состоянии Active и не переходит в Established. Что проверить?", opts: ["Доступность TCP-порта 179, IP соседа и номер AS", "Порт UDP 53", "ICMP TTL=1", "Имя VLAN 10"], exp: "BGP работает поверх TCP 179; состояние Active означает неудачные попытки подключения к пиру." },
    en: { q: "A BGP session stays stuck in 'Active' and never reaches 'Established'. What do you verify?", opts: ["TCP port 179 reachability, peer IP, and ASN match", "UDP port 53", "ICMP TTL=1", "VLAN 10 name"], exp: "BGP relies on TCP port 179; 'Active' means TCP connection attempts to the peer are failing." }
  },
  {
    fault: 'router',
    uz: { q: "Routerda bir manzilga ikkita marshrut bor: static route (AD=1) va OSPF (AD=110). Qaysi biri tanlanadi?", opts: ["Static route (chunki Administrative Distance kichik)", "OSPF (chunki dynamic)", "Ikkalasi navbatma-navbat", "Hech qaysisi"], exp: "Routerlar eng kichik Administrative Distance qiymatiga ega marshrutga ishonadi (Static AD=1 < OSPF AD=110)." },
    ru: { q: "У маршрутизатора есть два маршрута: static (AD=1) и OSPF (AD=110). Какой выберется?", opts: ["Static route (меньше Administrative Distance)", "OSPF (он динамический)", "Оба по очереди", "Ни один"], exp: "Чем ниже Administrative Distance (AD), тем выше приоритет источника маршрута." },
    en: { q: "A router has both a static route (AD=1) and an OSPF route (AD=110) for the same prefix. Which wins?", opts: ["Static route (lower Administrative Distance)", "OSPF (because it is dynamic)", "Round-robin load balance", "Neither"], exp: "Routers prefer the route source with the lowest Administrative Distance." }
  },
  {
    fault: 'router',
    uz: { q: "Traceroute natijasida paket 2 ta router orasida cheksiz aylanib, 'TTL exceeded' bermoqda. Bu qanday xato?", opts: ["Routing Loop (marshrutlash halqasi)", "MAC Flooding", "Port Security violation", "DHCP Starvation"], exp: "Ikki router bir-biriga qarama-qarshi default/static route yozilganda paket TTL tugaguncha aylanadi." },
    ru: { q: "В traceroute пакет бесконечно ходит между двумя маршрутизаторами до 'TTL exceeded'. Что это?", opts: ["Routing Loop (петля маршрутизации)", "MAC Flooding", "Port Security", "DHCP Starvation"], exp: "Встречные маршруты заставляют пакет прыгать туда-обратно до обнуления TTL." },
    en: { q: "Traceroute shows packets bouncing back and forth between two routers until TTL expires. What is this?", opts: ["Routing Loop", "MAC Flooding", "Port Security trip", "DHCP Starvation"], exp: "Misconfigured mutually pointing routes bounce traffic until TTL reaches zero." }
  },
  {
    fault: 'pc',
    uz: { q: "Linux serverga yangi statik IP berildi, lekin 'ping 8.8.8.8' -> 'Network is unreachable' deyapti. Sabab?", opts: ["Default route (ip route add default via ...) yo'q", "SSH parol xato", "Disk to'lgan", "SWAP o'chirilgan"], exp: "'Network is unreachable' yadroda kerakli yo'nalish yoki default gateway jadvalda yo'qligini bildiradi." },
    ru: { q: "На Linux задали статический IP, но 'ping 8.8.8.8' пишет 'Network is unreachable'. Причина?", opts: ["Отсутствует маршрут по умолчанию (default gateway)", "Неверный пароль SSH", "Заполнен диск", "Отключён SWAP"], exp: "Ядро сообщает 'Network is unreachable', когда в таблице маршрутизации нет пути к сети." },
    en: { q: "Static IP configured on Linux, but 'ping 8.8.8.8' returns 'Network is unreachable'. Why?", opts: ["No default route (default gateway) in the routing table", "Wrong SSH password", "Disk full", "Swap disabled"], exp: "Without a default route, the kernel has no path for external destinations." }
  },
  {
    fault: 'router',
    uz: { q: "Ofisda yangi xodimlar ko'paygach DHCP server yangi IP bermay qo'ydi. Logda 'no free leases' chiqmoqda. Nima qilasiz?", opts: ["DHCP Pool diapazonini kengaytirish yoki lease time ni kamaytirish", "Switchlarni bo'yash", "Monitorni almashtirish", "DNS A yozuvini o'chirish"], exp: "Pool to'lganda bo'sh IP qolmaydi; lease time ni qisqartirish yoki subnetni kengaytirish (/23) muammoni hal qiladi." },
    ru: { q: "В офисе стало больше людей, и DHCP перестал выдавать IP с ошибкой 'no free leases'. Решение?", opts: ["Расширить пул адресов DHCP или уменьшить время аренды (lease time)", "Перекрасить свичи", "Заменить монитор", "Удалить DNS A-запись"], exp: "Все адреса пула заняты; сокращение lease time или расширение подсети освободит адреса." },
    en: { q: "DHCP stops handing out IPs with 'no free leases' logged. What is the fix?", opts: ["Expand the DHCP pool range or shorten lease duration", "Repaint the switches", "Replace monitors", "Delete DNS A records"], exp: "The IP pool is exhausted; shorter leases or a larger subnet free up addresses." }
  },
  {
    fault: 'router',
    uz: { q: "VLAN 10 va VLAN 20 mijozlari bir DHCP serverdan IP olishlari kerak, lekin DHCP boshqa VLAN da. Routerda nima sozlanadi?", opts: ["DHCP Relay (Cisco 'ip helper-address' / MikroTik DHCP-Relay)", "BGP Confederations", "Telnet Banner", "Static ARP"], exp: "DHCP broadcast paketlari VLAN/Router chegarasidan o'tmaydi, shu uchun DHCP Relay kerak." },
    ru: { q: "Клиенты VLAN 10 и VLAN 20 должны получать IP от DHCP-сервера в другом VLAN. Что настроить?", opts: ["DHCP Relay (ip helper-address)", "BGP Confederations", "Telnet Banner", "Static ARP"], exp: "Широковещательные DHCP-запросы не проходят через маршрутизатор без DHCP Relay." },
    en: { q: "Clients in VLAN 10 and 20 must get IPs from a DHCP server in another subnet. What do you configure on the router?", opts: ["DHCP Relay (ip helper-address)", "BGP Confederations", "Telnet Banner", "Static ARP"], exp: "Broadcast DHCP Discovery packets do not cross L3 boundaries without a DHCP Relay." }
  },
  {
    fault: 'srv',
    uz: { q: "Domen MX yozuvi yangilandi, lekin eski pochta serveriga xatlar kelyapti. Buning sababi nimada?", opts: ["DNS TTL muddati tugaguncha keshda eski yozuv saqlanadi", "SMTP port 80 ga o'tgan", "POP3 kabeli uzilgan", "SSD tezligi oshgan"], exp: "DNS serverlar eski yozuvni TTL (Time To Live) vaqti tugamaguncha keshdan berib turadi." },
    ru: { q: "Запись MX обновилась, но письма ещё идут на старый сервер. В чём причина?", opts: ["Не истёк DNS TTL — старые записи всё ещё в кэше", "SMTP перешёл на порт 80", "Оборван кабель POP3", "Выросла скорость SSD"], exp: "Резолверы хранят старую запись до истечения значения TTL." },
    en: { q: "MX records were updated, yet mail still hits the old mail server. Why?", opts: ["DNS caching until the previous TTL expires", "SMTP moved to port 80", "POP3 cable cut", "SSD speed increased"], exp: "Resolvers cache DNS records for the duration of the previous TTL." }
  },
  {
    fault: 'srv',
    uz: { q: "'zgulomov.uz' saytiga kirganda domen egasini tekshirish uchun qaysi DNS yozuvi kerak bo'ladi (masalan Let's Encrypt yoki Google)?", opts: ["TXT yozuvi", "PTR yozuvi", "AAAA yozuvi", "SRV yozuvi"], exp: "Domen egaligini tasdiqlash, SPF va DKIM ma'lumotlari DNS TXT yozuvida saqlanadi." },
    ru: { q: "Какая DNS-запись обычно используется для подтверждения владения доменом (SSL / SPF)?", opts: ["TXT-запись", "PTR-запись", "AAAA-запись", "SRV-запись"], exp: "Токены верификации, SPF и DKIM размещаются в записях типа TXT." },
    en: { q: "Which DNS record type is used to verify domain ownership (Let's Encrypt, SPF, DKIM)?", opts: ["TXT record", "PTR record", "AAAA record", "SRV record"], exp: "Domain ownership challenges and SPF/DKIM policies live in TXT records." }
  },
  {
    fault: 'srv',
    uz: { q: "IPv4 manzildan domen nomini teskari aniqlash (Reverse DNS — pochta serverlari spamga tushmasligi uchun) qaysi yozuv orqali bo'ladi?", opts: ["PTR yozuvi", "CNAME yozuvi", "MX yozuvi", "NS yozuvi"], exp: "PTR (Pointer) yozuvi IP manzilni domen nomiga bog'laydi va pochta serverlari uchun muhim." },
    ru: { q: "Какая DNS-запись отвечает за обратный резолвинг IP в имя домена (Reverse DNS)?", opts: ["PTR-запись", "CNAME-запись", "MX-запись", "NS-запись"], exp: "PTR-запись преобразует IP-адрес обратно в доменное имя, что критично для почтовых серверов." },
    en: { q: "Which DNS record maps an IP address back to a hostname (Reverse DNS for mail servers)?", opts: ["PTR record", "CNAME record", "MX record", "NS record"], exp: "PTR records provide IP-to-hostname reverse lookups." }
  },
  {
    fault: 'router',
    uz: { q: "192.168.10.0/26 tarmog'ida nechta foydalanish mumkin bo'lgan (usable) host IP manzili bor?", opts: ["62 ta", "64 ta", "126 ta", "30 ta"], exp: "/26 = 32-26 = 6 bit; 2^6 - 2 (network va broadcast) = 64 - 2 = 62 ta host." },
    ru: { q: "Сколько доступных для хостов IP-адресов в подсети 192.168.10.0/26?", opts: ["62", "64", "126", "30"], exp: "/26 оставляет 6 бит под хосты: 2^6 - 2 (сеть и broadcast) = 62 адреса." },
    en: { q: "How many usable host IP addresses exist in the subnet 192.168.10.0/26?", opts: ["62", "64", "126", "30"], exp: "/26 leaves 6 host bits: 2^6 - 2 = 62 usable host addresses." }
  },
  {
    fault: 'router',
    uz: { q: "Ikkita router orasidagi Point-to-Point aloqa uchun IPv4 manzillar isrof bo'lmasligi uchun qaysi maska eng qulay?", opts: ["/30 (yoki /31)", "/24", "/16", "/8"], exp: "/30 tarmog'ida aynan 2 ta usable IP bor — routerlar orasidagi bog'lanish uchun standart." },
    ru: { q: "Какая маска подсети оптимальна для соединения точка-точка (Point-to-Point) между двумя роутерами?", opts: ["/30 (или /31)", "/24", "/16", "/8"], exp: "Маска /30 даёт ровно 2 рабочих IP-адреса, минимизируя расход адресного пространства." },
    en: { q: "Which subnet mask is most efficient for a Point-to-Point link between two routers?", opts: ["/30 (or /31)", "/24", "/16", "/8"], exp: "A /30 provides exactly 2 usable host IPs (/31 on supported links), saving address space." }
  },
  {
    fault: 'router',
    uz: { q: "Asosiy Gateway router o'chib qolganda zaxira router avtomatik Virtual IP ni olishi uchun qaysi protokol ishlatiladi?", opts: ["VRRP yoki HSRP", "FTP", "TELNET", "SMTP"], exp: "FHRP protokollar (VRRP, HSRP, GLBP) Gateway zaxirasini (High Availability) ta'minlaydi." },
    ru: { q: "Какой протокол позволяет резервному роутеру автоматически подхватить Virtual IP шлюза при сбое основного?", opts: ["VRRP или HSRP", "FTP", "TELNET", "SMTP"], exp: "Протоколы резервирования шлюза (VRRP/HSRP) обеспечивают отказоустойчивый Default Gateway." },
    en: { q: "Which protocol provides an automatic failover Virtual IP for a backup gateway router?", opts: ["VRRP or HSRP", "FTP", "Telnet", "SMTP"], exp: "First Hop Redundancy Protocols (VRRP/HSRP) keep the default gateway highly available." }
  },
  {
    fault: 'pc',
    uz: { q: "Tarmoqda 8.8.8.8 ga ping 15 ms, lekin har 30 soniyada 2-3 ta paket tushib qolyapti ('Request timed out'). Buni qaysi vosita bilan aniqroq tekshirasiz?", opts: ["mtr (My Traceroute) orqali qaysi hopda loss borligini", "Notepad orqali", "Paint dasturida", "BIOS parolini ochish bilan"], exp: "MTR ping va traceroute ni birlashtirib, aynan qaysi oraliq tugunda paket yo'qolayotganini foizda ko'rsatadi." },
    ru: { q: "Пинг до 8.8.8.8 составляет 15 мс, но периодически теряются пакеты. Какой утилитой точнее найти проблемный узел?", opts: ["mtr (комбинация ping и traceroute по хопам)", "Блокнот", "Paint", "Сброс BIOS"], exp: "MTR показывает процент потерь пакетов и задержку на каждом промежуточном узле маршрута." },
    en: { q: "Ping to 8.8.8.8 averages 15ms, but packets intermittently drop. Which tool pinpoints which hop is losing packets?", opts: ["mtr (My Traceroute)", "Notepad", "Paint", "BIOS password reset"], exp: "MTR continuously probes every hop along the path to expose per-hop packet loss." }
  },
  {
    fault: 'srv',
    uz: { q: "Tarmoqda 'time sync' buzilgani sababli Kerberos autentifikatsiya va TOTP 2FA kodlari ishlamay qoldi. Qaysi servisni sozlash kerak?", opts: ["NTP (Network Time Protocol — 123 UDP)", "FTP (21 TCP)", "SNMP (161 UDP)", "POP3 (110 TCP)"], exp: "Vaqt farqi 5 daqiqadan oshsa Kerberos, TOTP va TLS loglari xatolik beradi; barcha serverlar NTP orqali sinxronlanishi shart." },
    ru: { q: "Из-за рассинхронизации часов на серверах сломались Kerberos и 2FA-коды. Какую службу настроить?", opts: ["NTP (UDP 123)", "FTP (TCP 21)", "SNMP (UDP 161)", "POP3 (TCP 110)"], exp: "Протокол NTP синхронизирует точное время, необходимое для Kerberos, TOTP и корреляции логов." },
    en: { q: "Time drift across servers broke Kerberos auth and TOTP 2FA tokens. Which service must be configured?", opts: ["NTP (UDP port 123)", "FTP (TCP 21)", "SNMP (UDP 161)", "POP3 (TCP 110)"], exp: "NTP keeps server clocks accurate for auth tokens, certificates, and distributed logs." }
  },
  {
    fault: 'router',
    uz: { q: "MikroTik routerda ikkita ISP (Asosiy va Zaxira internet) ulangan. Asosiy kanal uzilganda zaxiraga avtomatik o'tish uchun nima qilinadi?", opts: ["Route jadvalida 'check-gateway=ping' va har xil 'distance' qo'yish", "Ikkala kabelni bitta rozetkaga tiqish", "MAC manzilni o'chirish", "Wi-Fi nomini o'zgartirish"], exp: "Distance=1 (Check Gateway) va Distance=2 bilan asosiy ISP o'chganda trafik avtomatik zaxiraga o'tadi." },
    ru: { q: "К MikroTik подключены два провайдера. Как настроить автоматический переход на резервный канал при падении основного?", opts: ["Прописать разную distance и 'check-gateway=ping' в IP Routes", "Соединить оба кабеля скруткой", "Удалить MAC", "Сменить имя Wi-Fi"], exp: "Параметр check-gateway контролирует доступность шлюза и переключает маршрут на большую distance." },
    en: { q: "Two ISPs are plugged into a MikroTik router. How do you configure automatic failover when ISP1 goes down?", opts: ["Use different route distances with 'check-gateway=ping'", "Splice both cables together", "Delete MAC addresses", "Rename the Wi-Fi SSID"], exp: "Check-gateway disables the lower-distance primary route on timeout, failing over to the backup." }
  },
  {
    fault: 'pc',
    uz: { q: "Foydalanuvchi brauzerda boshqa saytlarni ochyapti, lekin faqat bitta ichki saytga eski IP ga qarab ketyapti. Lokal kesh qayerda bo'lishi mumkin?", opts: ["OS 'hosts' faylida (/etc/hosts yoki C:\\Windows\\System32\\drivers\\etc\\hosts) va DNS keshda", "Monitor xotirasida", "Klaviatura buferida", "Router ventilyatorida"], exp: "Tizim DNS dan oldin mahalliy 'hosts' faylini tekshiradi; u yerda eski statik yozuv qolib ketgan bo'lishi mumkin." },
    ru: { q: "Все сайты работают, а один внутренний домен упорно открывается по старому IP на одном ПК. Где искать?", opts: ["В локальном файле 'hosts' и DNS-кэше ОС", "В памяти монитора", "В буфере клавиатуры", "В вентиляторе роутера"], exp: "Файл hosts имеет приоритет выше DNS и часто содержит устаревшие ручные записи." },
    en: { q: "A single PC keeps resolving an internal hostname to an old IP while other PCs work fine. Where do you check first?", opts: ["Local 'hosts' file and OS DNS cache", "Monitor memory", "Keyboard buffer", "Router fan"], exp: "Operating systems check the local hosts file before querying DNS servers." }
  },
  {
    fault: 'srv',
    uz: { q: "Serverda UDP va TCP protokollari farqi nimada? Qaysi biri Video qo'ng'iroq (VoIP/RTP) va DNS so'rovlari uchun tezkorligi sabab afzal?", opts: ["UDP — ulanish (handshake) talab qilmaydi, kechikish minimal", "TCP — handshake siz ishlaydi", "Ikkalasi ham faqat kabelsiz ishlaydi", "UDP faqat fayl ko'chirish uchun"], exp: "UDP tezligi tufayli real vaqtli VoIP, DNS va video oqimlarda ishlatiladi; TCP esa kafolatli yetkazishda." },
    ru: { q: "В чём разница TCP и UDP и почему для VoIP и DNS предпочитают UDP?", opts: ["UDP не тратит время на handshake (минимальная задержка)", "TCP работает без рукопожатия", "Оба работают только по Wi-Fi", "UDP только для скачивания файлов"], exp: "UDP не требует установления соединения и повторных передач, давая минимальный пинг в реальном времени." },
    en: { q: "Why is UDP preferred over TCP for VoIP calls and standard DNS queries?", opts: ["UDP avoids 3-way handshake and retransmission latency", "TCP has no handshake", "Both are wireless-only", "UDP is only for big file downloads"], exp: "UDP is connectionless with minimal overhead, ideal for low-latency streams and quick lookups." }
  },
  {
    fault: 'router',
    uz: { q: "Linux da 'ss -tulnp' buyrug'i tarmoq adminiga nimani ko'rsatadi?", opts: ["Serverda qaysi TCP/UDP portlar ochiq (LISTEN) ekanligini va qaysi dastur band qilganini", "Faqat CPU haroratini", "Foydalanuvchi parollarini", "Wi-Fi signal foizini"], exp: "'ss -tulnp' — portlarni tekshirish va qaysi servis qaysi portda tinglayotganini ko'rishning eng tezkor usuli." },
    ru: { q: "Что показывает команда 'ss -tulnp' в Linux?", opts: ["Какие TCP/UDP порты открыты (LISTEN) и какими процессами заняты", "Только температуру CPU", "Пароли пользователей", "Уровень сигнала Wi-Fi"], exp: "'ss -tulnp' мгновенно показывает открытые сокеты и связанные с ними PID/программы." },
    en: { q: "What does running 'ss -tulnp' on a Linux server show?", opts: ["Open listening TCP/UDP ports and the processes using them", "CPU temperature only", "User passwords", "Wi-Fi percentage"], exp: "'ss -tulnp' lists active listening sockets along with their owning process names and PIDs." }
  }
];

// Batch 2: Switching, VLANs, STP, LACP, PoE, Optics & Wi-Fi (26-50)
window.NETLAB_QUIZ_POOL.push(
  {
    fault: 'switch',
    uz: { q: "Yangi VLAN 20 yaratildi va kompyuter porti 'access vlan 20' qilindi, lekin Gateway (Router) bilan aloqa yo'q. Nima unutilgan?", opts: ["Switch va Router orasidagi portda 802.1Q Trunk yoqilmagan", "Wi-Fi paroli eski", "SSH 22-portda", "RAM to'lgan"], exp: "VLAN trafigi Switch va Router orasidan o'tishi uchun uplink port albatta Trunk (802.1Q) rejimida bo'lishi kerak." },
    ru: { q: "Создан VLAN 20, порт ПК в access vlan 20, но связи с Router нет. Что забыли?", opts: ["Не включён 802.1Q Trunk на порту между Switch и Router", "Старый пароль Wi-Fi", "SSH на 22 порту", "Заполнена ОЗУ"], exp: "Между коммутатором и роутером для передачи тегированного трафика VLAN нужен режим Trunk." },
    en: { q: "VLAN 20 was assigned to an access port, yet clients cannot reach the Router. What is missing?", opts: ["802.1Q Trunking between the Switch and Router", "New Wi-Fi password", "SSH port 22", "RAM capacity"], exp: "Tagged VLAN frames require an 802.1Q Trunk uplink to traverse to the router." }
  },
  {
    fault: 'switch',
    uz: { q: "Kimdir ofisda bitta patch-kordni ikkala uchini ham switchning 2 ta portiga tiqib qo'ydi. Butun tarmoq qotib qoldi! Bu nima va uni nima to'xtatadi?", opts: ["Broadcast Storm (L2 halqa) — STP / RSTP va Loop Guard", "DNS Loop — Fail2Ban", "SQL Injection — WAF", "SSL Error — Certbot"], exp: "L2 halqa cheksiz broadcast bo'ronini yaratadi; STP (Spanning Tree / RSTP) ortiqcha portni bloklab halqani to'xtatadi." },
    ru: { q: "Кто-то воткнул оба конца патч-корда в один свитч и сеть легла. Что это и что спасает?", opts: ["Широковещательный шторм (L2 петля) — STP / RSTP", "DNS-петля — Fail2Ban", "SQL-инъекция — WAF", "Ошибка SSL — Certbot"], exp: "STP/RSTP обнаруживает L2-петлю и переводит резервный порт в состояние blocking." },
    en: { q: "Someone plugged both ends of a patch cord into the same switch, freezing the LAN. What happened and what prevents it?", opts: ["Broadcast Storm (L2 loop) — STP / RSTP + Loop Guard", "DNS loop — Fail2Ban", "SQLi — WAF", "TLS error — Certbot"], exp: "Spanning Tree (STP/RSTP) detects L2 loops and blocks redundant paths." }
  },
  {
    fault: 'switch',
    uz: { q: "Cisco switchga xodim portida faqat 1 ta kompyuter ulanishi mumkin bo'lishi uchun (boshqa switch ulasa port o'chishi) qaysi himoya yoqiladi?", opts: ["Port Security + BPDU Guard", "BGP Routing", "VRRP Preempt", "NAT Overload"], exp: "Port Security MAC sonini cheklaydi, BPDU Guard esa ruxsatsiz switch ulanganda portni darhol err-disable qiladi." },
    ru: { q: "Какая защита на порту доступа ограничит число MAC-адресов до 1 и заблокирует чужой коммутатор?", opts: ["Port Security + BPDU Guard", "BGP Routing", "VRRP Preempt", "NAT Overload"], exp: "Port Security контролирует количество MAC, а BPDU Guard отключает порт при подключении свича." },
    en: { q: "Which feature restricts an access port to 1 MAC address and shuts down unauthorized switches?", opts: ["Port Security + BPDU Guard", "BGP Routing", "VRRP Preempt", "PAT / NAT"], exp: "Port Security enforces MAC limits and BPDU Guard shuts down ports receiving rogue BPDUs." }
  },
  {
    fault: 'switch',
    uz: { q: "Switch va Server o'rtasida ikkita 1 Gbps kabelni birlashtirib 2 Gbps o'tkazuvchanlik + zaxira olish uchun qaysi texnologiya ishlatiladi?", opts: ["LACP (802.3ad Link Aggregation / EtherChannel)", "RIP v1", "ARP Proxy", "Telnet"], exp: "LACP ikkita yoki ko'proq fizik portni bitta mantiqiy kanalga (Bonding / Port-Channel) birlashtiradi." },
    ru: { q: "Какая технология объединяет два 1-гигабитных линка между сервером и свитчом в один логический канал 2 Гбит/с?", opts: ["LACP (802.3ad Link Aggregation / Bonding)", "RIP v1", "Proxy ARP", "Telnet"], exp: "LACP агрегирует несколько физических портов для увеличения пропускной способности и отказоустойчивости." },
    en: { q: "Which protocol bonds two 1 Gbps switch-to-server links into one 2 Gbps redundant channel?", opts: ["LACP (802.3ad Link Aggregation)", "RIP v1", "Proxy ARP", "Telnet"], exp: "LACP combines physical interfaces into a logical Port-Channel for throughput and failover." }
  },
  {
    fault: 'switch',
    uz: { q: "IP kamera va Wi-Fi Access Point bitta Ethernet kabeldan ham data, ham tok olyapti, lekin bitta kamera yoqilmayapti. Nimani tekshirasiz?", opts: ["PoE Budget (switchning umumiy vatt quvvati yetayotganini) va kabel juftlarini", "DNS TXT yozuvini", "Linux chmod ni", "Nginx gzip ni"], exp: "Switchning PoE byudjeti (masalan 120W) to'lganda keyingi portlarga quvvat yetmay qoladi." },
    ru: { q: "Камера и точка доступа питаются по кабелю (PoE), но одна камера не включается. Что проверить?", opts: ["PoE-бюджет коммутатора (хватает ли ватт) и целостность жил", "DNS TXT", "Linux chmod", "Nginx gzip"], exp: "При исчерпании общего PoE-бюджета коммутатор не подаёт питание на следующие порты." },
    en: { q: "IP cameras run over PoE, but a newly plugged camera won't power on. What do you inspect?", opts: ["Switch PoE power budget (wattage) and cable integrity", "DNS TXT record", "Linux chmod", "Nginx gzip"], exp: "If the switch's total PoE wattage budget is exceeded, additional ports receive no power." }
  },
  {
    fault: 'pc',
    uz: { q: "Kompyuter Gigabit (1000 Mbps) switchga ulangan, lekin tezlik faqat 100 Mbps da turibdi. Eng ko'p uchraydigan sabab?", opts: ["RJ-45 kabeldagi 8 ta simdan 1 tasi (4-5 yoki 7-8 jufti) uzilgan/siqilmagan", "Brauzer eski", "Protsessor sovuq", "SSL kaliti yo'q"], exp: "100 Mbps faqat 4 ta simda (1,2,3,6) ishlayveradi, lekin 1000 Mbps (Gigabit) barcha 8 ta sim butun bo'lishini talab qiladi." },
    ru: { q: "ПК подключён к гигабитному порту, но линк поднимается только на 100 Мбит/с. Частая причина?", opts: ["Обрыв или плохой обжим одной из пар 4-5 или 7-8 в кабеле", "Старый браузер", "Холодный CPU", "Нет SSL-ключа"], exp: "100 Мбит/с работает по 4 жилам (1,2,3,6), а для 1 Гбит/с нужны все 8 жил." },
    en: { q: "A PC plugged into a 1 Gbps switch negotiates at only 100 Mbps. Most common reason?", opts: ["Damage or bad crimp on pins 4-5 or 7-8 (Gigabit needs all 8 wires)", "Old browser", "Cool CPU", "No SSL key"], exp: "100Base-TX uses 2 pairs (pins 1,2,3,6), whereas 1000Base-T requires all 4 pairs intact." }
  },
  {
    fault: 'switch',
    uz: { q: "100 metrdan uzun masofaga (masalan 160 metr) Cat6 Ethernet kabel tortildi — signal umuman chiqmayapti yoki uzilyapti. Standart chegara qancha?", opts: ["100 metr (90m magistral + 10m patch-kord), uzoqqa Optika (SFP) kerak", "500 metr", "1 kilometr", "25 metr"], exp: "Misli twisted-pair Ethernet standarti maksimal 100 metr; undan uzoqqa optik tolali kabel + SFP ishlatiladi." },
    ru: { q: "Протянули витую пару Cat6 на 160 метров — линк падает. Какова максимальная длина по стандарту?", opts: ["100 метров (далее нужна оптика + SFP)", "500 метров", "1 километр", "25 метров"], exp: "Затухание сигнала в витой паре позволяет стабильную работу до 100 метров." },
    en: { q: "A 160-meter Cat6 copper run keeps dropping packets. What is the IEEE standard max distance?", opts: ["100 meters (longer runs require fiber optics + SFP)", "500 meters", "1 kilometer", "25 meters"], exp: "Copper twisted-pair Ethernet is rated up to 100 meters due to signal attenuation." }
  },
  {
    fault: 'switch',
    uz: { q: "Switch portida 'SFP' optik moduli turibdi, lekin Link yonmayapti. Optik patch-kord (LC-LC) ulanganda birinchi nima tekshiriladi?", opts: ["TX va RX tolalari joyi almashgan-almashmaganligi (Tx->Rx) va SFP to'lqin uzunligi (nm)", "DHCP pool hajmi", "HTTP header", "Swap fayli"], exp: "Dupleks optikada bir tarafdagi TX (uzatuvchi) ikkinchi tarafdagi RX (qabul qiluvchi) ga tushishi shart." },
    ru: { q: "Оптический SFP-модуль вставлен, но линк не поднимается. Что проверяют первым на патч-корде LC-LC?", opts: ["Не перепутаны ли волокна TX и RX (Tx должен идти в Rx) и длина волны (nm)", "Размер пула DHCP", "HTTP header", "Файл подкачки"], exp: "В двухволоконной оптике передатчик TX должен попадать строго в приёмник RX с той же длиной волны." },
    en: { q: "Fiber SFP modules are inserted on both ends, yet no link comes up. What is your first check on duplex LC fiber?", opts: ["TX/RX polarity flip (TX must meet RX) and matching wavelength (nm)", "DHCP pool size", "HTTP header", "Linux swap"], exp: "Swap the fiber strands so TX feeds into the remote RX, and verify matching wavelengths." }
  },
  {
    fault: 'switch',
    uz: { q: "Bitta tolali BiDi WDM SFP modullaridan (masalan 1310/1550 nm) juftlik sifatida foydalanganda nima qoidaga amal qilinadi?", opts: ["Bir uchi 1310TX/1550RX, ikkinchi uchi esa qarama-qarshi 1550TX/1310RX bo'lishi shart", "Ikkalasi ham bir xil 1310TX bo'lishi kerak", "Ikkala uchiga Cat5 ulanadi", "PoE yoqiladi"], exp: "BiDi WDM juftligi teskari to'lqin uzunliklarida ishlaydi; ikkita bir xil BiDi SFP bir-birini ko'rmaydi." },
    ru: { q: "Какое правило действует при установке пары одноволоконных модулей BiDi WDM SFP?", opts: ["На одном конце 1310/1550, на другом встречный 1550/1310 нм", "Оба должны быть строго 1310/1310", "Ставить Cat5", "Включать PoE"], exp: "Одноволоконные BiDi SFP работают строго в паре со встречными длинами волн." },
    en: { q: "What rule applies when deploying a pair of single-strand BiDi WDM SFP transceivers?", opts: ["One end must be 1310TX/1550RX and the opposite end 1550TX/1310RX", "Both ends must be identical 1310TX", "Use Cat5 cable", "Enable PoE"], exp: "BiDi transceivers operate in complementary wavelength pairs." }
  },
  {
    fault: 'switch',
    uz: { q: "Switch porti statistikasida 'CRC errors' va 'Input errors' keskin oshib bormoqda. Bu ko'pincha nimaning belgisi?", opts: ["Fizik qatlam muammosi: sifatsiz kabel, yomon siqilgan RJ-45 yoki elektromagnit shovqin", "SQL bazada jadval yo'q", "SSL muddati tugagan", "DNS A yozuvi xato"], exp: "CRC (Cyclic Redundancy Check) xatolari kabel/konnektor shikastlangani yoki kuchli elektr kabel yonidan o'tganidan dalolat beradi." },
    ru: { q: "На порту коммутатора стремительно растут счётчики 'CRC errors'. О чём это говорит?", opts: ["Проблема физического уровня: битый кабель, плохой обжим или электромагнитные наводки", "Нет таблицы SQL", "Истёк SSL", "Ошибка DNS A"], exp: "Ошибки контрольной суммы CRC возникают из-за повреждения кабеля/разъёма или помех." },
    en: { q: "A switch port shows rapidly climbing 'CRC errors'. What does this typically indicate?", opts: ["Layer 1 fault: damaged cable, poor RJ-45 crimp, or EMI noise", "Missing SQL table", "Expired SSL", "Wrong DNS A record"], exp: "CRC frame checksum errors point to corrupted physical signals from bad cabling or interference." }
  },
  {
    fault: 'switch',
    uz: { q: "Bir port 'Half-Duplex' da, qarama-qarshi port esa 'Full-Duplex' da qolib ketgan. Tarmoqda qanday alomat ko'rinadi?", opts: ["Kecha-kunduz 'Late Collisions' ko'payib, tezlik keskin tushib ketadi", "Soat noto'g'ri ishlaydi", "Ekran qorayadi", "SSH porti 443 bo'ladi"], exp: "Duplex Mismatch ulanishni o'ldirmaydi, lekin kechikish va Late Collision sabab tezlikni 5-10% gacha tushiradi." },
    ru: { q: "На одном порту стоит Half-Duplex, на другом Full-Duplex. Как это проявится?", opts: ["Резко падает скорость и растут 'Late Collisions'", "Сбиваются часы", "Гаснет экран", "SSH меняет порт"], exp: "Duplex Mismatch вызывает коллизии и огромные потери пропускной способности." },
    en: { q: "One link partner is set to Half-Duplex and the other to Full-Duplex. What symptom occurs?", opts: ["Severe slowness accompanied by climbing 'Late Collisions'", "Clock skew", "Black screen", "SSH changes port"], exp: "A duplex mismatch triggers late collisions and drastic throughput degradation." }
  },
  {
    fault: 'switch',
    uz: { q: "Korporativ Wi-Fi tarmog'ida xodimlar bino bo'ylab yurganda telefon bir Access Point dan ikkinchisiga uzilishsiz o'tishi nima deyiladi?", opts: ["Fast Roaming (802.11r / 802.11k / 802.11v)", "Port Mirroring", "ARP Spoofing", "Static NAT"], exp: "802.11k/v/r standartlari Wi-Fi nuqtalari orasida millisekundlarda uzilishsiz (roaming) o'tishni ta'minlaydi." },
    ru: { q: "Как называется бесшовное переключение телефона между точками доступа Wi-Fi при ходьбе по зданию?", opts: ["Fast Roaming (802.11r / k / v)", "Port Mirroring", "ARP Spoofing", "Static NAT"], exp: "Протоколы 802.11k/v/r ускоряют передачу клиента между точками доступа без разрыва VoIP." },
    en: { q: "What enables phones to transition seamlessly between office Wi-Fi Access Points while walking?", opts: ["Fast Roaming (802.11r / k / v)", "Port Mirroring", "ARP Spoofing", "Static NAT"], exp: "802.11k/v/r speed up AP discovery and re-authentication for seamless roaming." }
  },
  {
    fault: 'switch',
    uz: { q: "2.4 GHz Wi-Fi da qo'shni nuqtalar bir-biriga shovqin (interferentsiya) bermasligi uchun qaysi 3 ta kesishmaydigan kanal tanlanadi?", opts: ["1, 6 va 11-kanallar", "2, 3 va 4-kanallar", "10, 11 va 12-kanallar", "100, 104 va 108"], exp: "2.4 GHz diapazonda faqat 1, 6 va 11-kanallar bir-birini qoplamaydi (non-overlapping)." },
    ru: { q: "Какие 3 непересекающихся канала используют в Wi-Fi 2.4 ГГц во избежание помех между точками?", opts: ["Каналы 1, 6 и 11", "2, 3 и 4", "10, 11 и 12", "100, 104 и 108"], exp: "В диапазоне 2.4 ГГц при ширине 20 МГц только каналы 1, 6 и 11 не перекрывают друг друга." },
    en: { q: "Which three non-overlapping channels are used in 2.4 GHz Wi-Fi deployments to avoid interference?", opts: ["Channels 1, 6, and 11", "Channels 2, 3, and 4", "Channels 10, 11, and 12", "Channels 100, 104, and 108"], exp: "At 20 MHz width in 2.4 GHz, only channels 1, 6, and 11 do not overlap." }
  },
  {
    fault: 'switch',
    uz: { q: "Tarmoq muhandisi bir portdagi barcha trafikni Wireshark bilan tahlil qilish uchun switchda nima sozlaydi?", opts: ["SPAN / Port Mirroring", "DHCP Snooping", "Port Security", "RIP Passive Interface"], exp: "Port Mirroring (SPAN) tanlangan port paketlarining nusxasini analizator ulangan portga yo'naltiradi." },
    ru: { q: "Что настраивают на коммутаторе для захвата копии трафика другого порта в Wireshark?", opts: ["Port Mirroring (SPAN)", "DHCP Snooping", "Port Security", "Passive Interface"], exp: "SPAN / Port Mirroring дублирует весь трафик целевого порта на порт анализатора." },
    en: { q: "What switch feature copies traffic from a target port to an analyzer port for Wireshark capture?", opts: ["Port Mirroring (SPAN)", "DHCP Snooping", "Port Security", "Passive Interface"], exp: "SPAN mirrors frames from source ports/VLANs to a monitoring port." }
  },
  {
    fault: 'switch',
    uz: { q: "Ofisdagi rozetkaga begona odam o'zining arzon routerini tiqib qo'ydi va xodimlar undan soxta DHCP IP ola boshladi. Buni qaysi switch funksiyasi to'xtatadi?", opts: ["DHCP Snooping (Trusted/Untrusted port)", "HTTP Keep-Alive", "Syslog Level", "Traceroute"], exp: "DHCP Snooping faqat ruxsat etilgan (Trusted) portdan kelgan DHCP Offer larni o'tkazadi." },
    ru: { q: "Кто-то воткнул домашний роутер в розетку офиса, и тот стал раздавать чужие DHCP IP. Что защитит сеть?", opts: ["DHCP Snooping (доверенные и недоверенные порты)", "HTTP Keep-Alive", "Syslog", "Traceroute"], exp: "DHCP Snooping блокирует ответы DHCP-серверов (Offer/Ack) на всех untrusted портах." },
    en: { q: "Someone plugged a rogue home router into an office jack, handing out bad DHCP leases. What blocks this?", opts: ["DHCP Snooping (Trusted vs Untrusted ports)", "HTTP Keep-Alive", "Syslog", "Traceroute"], exp: "DHCP Snooping drops DHCP server messages originating from untrusted access ports." }
  },
  {
    fault: 'switch',
    uz: { q: "Xodim tarmog'ida Man-in-the-Middle (ARP Spoofing) hujumini to'xtatish uchun switchda qaysi himoya yoqiladi?", opts: ["DAI (Dynamic ARP Inspection)", "Telnet Timeout", "DNSSEC", "VLAN Pruning"], exp: "DAI DHCP Snooping jadvaliga tayanib, soxta MAC-IP bog'lanishli ARP paketlarni tashlab yuboradi." },
    ru: { q: "Какая функция коммутатора блокирует атаки ARP Spoofing (Man-in-the-Middle) в локальной сети?", opts: ["DAI (Dynamic ARP Inspection)", "Telnet Timeout", "DNSSEC", "VLAN Pruning"], exp: "DAI проверяет соответствие IP и MAC в ARP-пакетах по базе DHCP Snooping." },
    en: { q: "Which switch security feature prevents ARP Spoofing (MITM) attacks inside a LAN?", opts: ["DAI (Dynamic ARP Inspection)", "Telnet Timeout", "DNSSEC", "VLAN Pruning"], exp: "Dynamic ARP Inspection validates ARP packets against the DHCP Snooping binding table." }
  },
  {
    fault: 'switch',
    uz: { q: "Serverxonadagi switchning 2 ta qatoridan bittasi ishlamay qoldi, lekin boshqa portlar ishlayapti. Yana nima qilish mumkin?", opts: ["Redundant Power Supply (zaxira PSU) va zaxira switch portini tekshirish, config backup ni zaxira switchga quyish", "Kabelni qisqartirish", "Kompyuter sichqonchasini almashtirish", "Browser keshini tozalash"], exp: "Korporativ switchlar ikkita PSU va zaxira konfiguratsiya bilan tezkor almashtiriladi." },
    ru: { q: "Часть портов на свитче в серверной вышла из строя. Какой стандартный порядок восстановления?", opts: ["Проверить блок питания, переключить на резервный свитч и залить бэкап конфигурации", "Обрезать кабель", "Сменить мышь", "Очистить кэш браузера"], exp: "Резервное питание и регулярный бэкап конфигов позволяют быстро заменить вышедшее из строя железо." },
    en: { q: "A bank of ports on a rack switch dies. What is proper enterprise recovery?", opts: ["Fail over to spare switch/PSU and restore the backed-up switch configuration", "Cut the cables", "Swap mouse", "Clear browser cache"], exp: "Backed-up switch configs and hot-standby hardware ensure fast recovery from hardware faults." }
  },
  {
    fault: 'switch',
    uz: { q: "Trunk portda 'Native VLAN Mismatch' xatosi chiqmoqda (bir tarafda VLAN 1, ikkinchisida VLAN 99). Bu nimaga olib keladi?", opts: ["Tegsiz (untagged) paketlar noto'g'ri VLAN ga tushib, xavfsizlik va aloqa muammosini chiqaradi", "Ekran ko'k bo'ladi", "Printer qog'ozi tugaydi", "SSD hajmi kamayadi"], exp: "Trunk ikki uchida Native VLAN raqami bir xil bo'lishi shart, aks holda trafik bir VLAN dan ikkinchisiga sizib o'tadi." },
    ru: { q: "На Trunk-порту ошибка 'Native VLAN Mismatch' (VLAN 1 против VLAN 99). Чем это опасно?", opts: ["Нетегированный трафик попадает в чужой VLAN (утечка трафика / сбой STP)", "Синий экран", "Закончится бумага", "Уменьшится SSD"], exp: "Native VLAN должен совпадать на обоих концах транка." },
    en: { q: "A Trunk link reports 'Native VLAN Mismatch' (VLAN 1 vs VLAN 99). What does this cause?", opts: ["Untagged traffic leaks into the wrong VLAN and breaks STP control", "Blue screen", "Out of paper", "SSD shrinks"], exp: "Both ends of an 802.1Q trunk must match their Native VLAN ID." }
  },
  {
    fault: 'switch',
    uz: { q: "Nega korporativ tarmoqlarda barcha kompyuterlarni bitta VLAN 1 da qoldirmay, bo'limlarga (IT, Moliya, Mehmon Wi-Fi) VLAN ajratiladi?", opts: ["Broadcast domenini kichraytirish va bo'limlar orasida xavfsizlik izolyatsiyasi uchun", "Kabel rangi chiroyli chiqishi uchun", "Elektr energiyasi ko'payishi uchun", "Monitor kattalashishi uchun"], exp: "VLAN tarmoqni mantiqiy segmentlarga bo'lib, broadcast shovqinini kamaytiradi va xavfsizlikni oshiradi." },
    ru: { q: "Зачем корпоративную сеть делят на разные VLAN (IT, Бухгалтерия, Гостевой Wi-Fi) вместо одного VLAN 1?", opts: ["Изоляция безопасности и уменьшение широковещательного домена (Broadcast)", "Для красоты кабелей", "Чтобы росло потребление тока", "Для размера монитора"], exp: "Сегментация через VLAN ограничивает broadcast-трафик и изолирует критичные отделы." },
    en: { q: "Why do enterprise networks segment departments (IT, Finance, Guest Wi-Fi) into separate VLANs?", opts: ["Security isolation and shrinking broadcast domains", "Prettier cable colors", "Higher power usage", "Bigger monitors"], exp: "VLAN segmentation isolates sensitive subnets and minimizes broadcast congestion." }
  },
  {
    fault: 'switch',
    uz: { q: "IP telefon va uning orqasidagi kompyuter bitta tarmoq kabeliga ulangan. Switch portida qanday sozlama qo'llaniladi?", opts: ["Access VLAN (PC) + Voice VLAN (IP Telefon) bitta portda", "Telnet + FTP", "DHCP Disable", "Static BGP"], exp: "Switch porti bitta kabelda Data (Access VLAN) va Ovoz (Voice VLAN + QoS) ni birga ajratib o'tkaza oladi." },
    ru: { q: "IP-телефон и ПК за ним подключены через один кабель к одному порту свича. Как настраивается порт?", opts: ["Access VLAN для ПК + Voice VLAN для телефона на одном порту", "Telnet + FTP", "DHCP Disable", "Static BGP"], exp: "Функция Voice VLAN позволяет пропускать тегированный голосовой трафик с приоритетом QoS поверх порта доступа." },
    en: { q: "An IP phone and a PC behind it share a single wall jack to the switch. How is the switch port configured?", opts: ["Access Data VLAN (PC) + Voice VLAN (Phone) on the same port", "Telnet + FTP", "DHCP Disable", "Static BGP"], exp: "Voice VLAN carries tagged VoIP packets with QoS priority alongside untagged PC data." }
  },
  {
    fault: 'pc',
    uz: { q: "Katta 4K videokuzatuv (CCTV) kameralar oqimi tufayli ofis interneti va VoIP qo'ng'iroqlari uzilyapti. Birinchi qilinadigan ish?", opts: ["Kameralarni alohida VLAN ga chiqarish va VoIP uchun QoS (ustuvorlik) yoqish", "Barcha kameralarni sindirish", "Monitorni o'chirish", "DNS serverni o'chirish"], exp: "CCTV ni alohida VLAN ga ajratish va VoIP ga yuqori QoS berish ovoz sifatini saqlab qoladi." },
    ru: { q: "Потоки с 4K-камер забивают канал и рвутся VoIP-звонки. Правильное решение?", opts: ["Вынести камеры в отдельный VLAN и настроить QoS (приоритет для VoIP)", "Разбить камеры", "Выключить мониторы", "Отключить DNS"], exp: "Изоляция трафика CCTV и QoS-приоритизация голосовых пакетов устраняют джиттер." },
    en: { q: "4K CCTV streams are saturating links and causing choppy VoIP calls. What should you do?", opts: ["Isolate CCTV in its own VLAN and apply QoS priority for VoIP", "Smash the cameras", "Turn off monitors", "Stop DNS"], exp: "Traffic segmentation plus QoS ensures real-time voice packets bypass bulk video queues." }
  },
  {
    fault: 'switch',
    uz: { q: "Cisco yoki MikroTik da 'Switchport protected' / 'Port Isolation' funksiyasi nima vazifani bajaradi?", opts: ["Bir xil VLAN dagi portlar to'g'ridan-to'g'ri bir-biri bilan gaplashishini bloklaydi (faqat uplinkga ruxsat)", "Barcha portlarni 10 Gbps qiladi", "Parolni o'chiradi", "Soatni to'g'rilaydi"], exp: "Mehmon Wi-Fi yoki jamoat kompyuterlari bir-birini skanerlamasligi uchun Port Isolation juda foydali." },
    ru: { q: "Что делает функция 'Port Isolation' (Private VLAN / Protected Port) на коммутаторе?", opts: ["Запрещает клиентским портам общаться друг с другом напрямую (только через uplink)", "Делает 10 Гбит/с", "Удаляет пароль", "Ставит часы"], exp: "Изоляция портов защищает клиентов (например в гостевой сети) от атак друг на друга." },
    en: { q: "What does 'Port Isolation' / 'Protected Port' do on a switch?", opts: ["Prevents client ports from communicating directly with each other (only uplink allowed)", "Upgrades ports to 10G", "Clears passwords", "Syncs time"], exp: "Port isolation stops lateral client-to-client scanning while allowing gateway traffic." }
  },
  {
    fault: 'pc',
    uz: { q: "Tarmoq kabeli tortilayotganda UTP (ekransiz) va FTP/STP (ekranlangan) kabellarining farqi nimada?", opts: ["FTP/STP da folga ekran bor — kuchli elektr kabellar yonidan o'tganda shovqindan himoyalaydi", "UTP faqat optikadan iborat", "FTP da sim bo'lmaydi", "Farqi faqat narxida emas, rangida"], exp: "Elektr shovqini ko'p joylarda (220V/380V kabellar yonida) albatta ekranlangan FTP/STP va yerga ulash ishlatiladi." },
    ru: { q: "В чём главное отличие кабеля FTP/STP от обычного UTP при прокладке сети?", opts: ["У FTP/STP есть экран из фольги/оплётки для защиты от электромагнитных помех", "UTP — это оптоволокно", "В FTP нет медных жил", "Разница только в цвете"], exp: "Экранированная витая пара (FTP/STP) защищает сигнал рядом с силовыми электролиниями." },
    en: { q: "What is the key difference between FTP/STP and UTP Ethernet cabling?", opts: ["FTP/STP includes foil/braid shielding against electromagnetic interference", "UTP is optical fiber", "FTP has no copper pairs", "Only color differs"], exp: "Shielded twisted-pair cabling resists EMI noise near high-voltage electrical runs." }
  },
  {
    fault: 'switch',
    uz: { q: "Switch konfiguraitsyasini 'write memory' (yoki copy running-config startup-config) qilmasangiz, elektr o'chib yonganda nima bo'ladi?", opts: ["Oxirgi kiritilgan barcha sozlamalar o'chib ketadi!", "Switch tezligi 2 barobar oshadi", "Hamma parollar murakkablashadi", "Kabel uzunlashadi"], exp: "running-config RAM xotirada turadi; uni doim startup-config (NVRAM) ga saqlash shart!" },
    ru: { q: "Что случится при перезагрузке Cisco switch, если не выполнить 'write memory'?", opts: ["Все несохранённые изменения из RAM (running-config) исчезнут", "Скорость удвоится", "Пароли усложнятся", "Кабель удлинится"], exp: "Без сохранения в startup-config (NVRAM) свитч загрузится со старой конфигурацией." },
    en: { q: "What happens if a Cisco switch reboots without saving 'running-config' to 'startup-config'?", opts: ["All unsaved changes in RAM are lost on reboot", "Speed doubles", "Passwords harden", "Cables lengthen"], exp: "Unsaved changes reside in volatile RAM and vanish when power cycles." }
  },
  {
    fault: 'switch',
    uz: { q: "Kompyuter switch portiga ulanganda port har 20 soniyada 'Up -> Down -> Up' (flapping) bo'lyapti. Birinchi tekshiruv?", opts: ["Kabel konnektori (RJ-45) bo'sh qolgani, Auto-negotiation yoki boshqa portga ulab ko'rish", "Sayt shriftini o'zgartirish", "PDF o'qish", "Swap qo'shish"], exp: "Port flapping 90% holatda yomon siqilgan RJ-45, singan kabel yoki nosoz NIC/port sababli yuz beradi." },
    ru: { q: "Линк на порту постоянно мигает 'Up -> Down -> Up' (Port Flapping). Первая проверка?", opts: ["Проверить обжим коннектора RJ-45, кабель, Auto-negotiation или сменить порт", "Сменить шрифт сайта", "Открыть PDF", "Добавить Swap"], exp: "Флаппинг порта почти всегда вызван плохим контактом разъёма, перебитым кабелем или сбоем порта." },
    en: { q: "A switch interface keeps cycling 'Up -> Down -> Up' (link flapping). First step?", opts: ["Inspect the RJ-45 crimp, cable continuity, auto-negotiation, or test another port", "Change web font", "Open a PDF", "Add swap"], exp: "Link flapping usually stems from a loose RJ-45 plug, damaged wire, or failing NIC/port." }
  }
);

// Batch 3: Firewall, NAT, VPN, SSL/TLS, DDoS & Cybersecurity (51-75)
window.NETLAB_QUIZ_POOL.push(
  {
    fault: 'fw',
    uz: { q: "Sayt ochilganda brauzer 'NET::ERR_CERT_DATE_INVALID' (Xavfli sayt) xatosini beryapti. Eng tezkor va to'g'ri yechim?", opts: ["Reverse Proxy / Nginx da muddati o'tgan SSL sertifikatni yangilash", "Serverni qayta o'rnatish", "Domen nomini o'zgartirish", "Switch kabelini almashtirish"], exp: "CERT_DATE_INVALID xatosi SSL sertifikat muddati tugaganini bildiradi — Certbot yoki Proxy sertifikatini yangilash kifoya." },
    ru: { q: "Браузер выдаёт ошибку 'NET::ERR_CERT_DATE_INVALID' (Опасный сайт). Как исправить?", opts: ["Обновить просроченный SSL-сертификат на Reverse Proxy / Nginx", "Переустановить ОС", "Сменить домен", "Заменить патч-корд"], exp: "CERT_DATE_INVALID означает истечение срока действия SSL-сертификата — нужно обновить сертификат." },
    en: { q: "Browsers show 'NET::ERR_CERT_DATE_INVALID' on HTTPS. What is the fix?", opts: ["Renew or replace the expired SSL certificate on Proxy / Nginx", "Reinstall the OS", "Buy a new domain", "Replace Ethernet cable"], exp: "CERT_DATE_INVALID occurs when the presented SSL certificate has expired." }
  },
  {
    fault: 'fw',
    uz: { q: "Serverga sekundiga 50,000 ta soxta SYN so'rov (SYN Flood DDoS) kelmoqda. Qaysi himoyani yoqasiz?", opts: ["TCP SYN Cookies, Nginx Rate Limit va Fail2Ban qoidasini", "Serverni elektrdan uzish", "Barcha HTML fayllarni o'chirish", "Ping komandasini qayta yozish"], exp: "SYN Cookies yadro darajasida navbat to'lishini to'xtatadi, Rate Limit va Fail2Ban esa hujumchi IP larni bloklaydi." },
    ru: { q: "На сервер идёт 50 000 ложных SYN-пакетов в секунду (SYN Flood DDoS). Какую защиту включите?", opts: ["TCP SYN Cookies, Nginx Rate Limit и блокировку в Fail2Ban", "Выдернуть питание", "Удалить HTML-файлы", "Переписать ping"], exp: "SYN Cookies защищают стек TCP от переполнения, а Rate Limit и Fail2Ban отсекают атакующие IP." },
    en: { q: "Your server faces 50,000 fake SYN packets/sec (SYN Flood DDoS). What mitigation do you enable?", opts: ["TCP SYN Cookies, Nginx Rate Limiting & Fail2Ban", "Unplug server power", "Delete HTML files", "Rewrite ping"], exp: "SYN Cookies stop backlog exhaustion while Rate Limiting and Fail2Ban drop abusive IPs." }
  },
  {
    fault: 'fw',
    uz: { q: "Ichki tarmoqdagi barcha kompyuterlar (192.168.1.x) bitta tashqi Oq IP orqali internetga chiqishi qaysi texnologiya orqali ishlaydi?", opts: ["SNAT / Masquerade (PAT — Port Address Translation)", "ARP Broadcast", "VLAN Trunking", "SSH Forwarding"], exp: "PAT/Masquerade yuzlab ichki IP manzillarni turli portlar orqali bitta tashqi oq IP ga o'giradi." },
    ru: { q: "Какая технология позволяет всем офисным ПК (192.168.1.x) выходить в интернет через один белый IP?", opts: ["SNAT / Masquerade (PAT — трансляция адресов и портов)", "ARP Broadcast", "VLAN Trunking", "SSH Forwarding"], exp: "Masquerade (PAT) подменяет серые адреса и порты на единый внешний белый IP." },
    en: { q: "Which NAT mechanism lets hundreds of private LAN hosts (192.168.1.x) share one public IP?", opts: ["SNAT / Masquerade (PAT — Port Address Translation)", "ARP Broadcast", "VLAN Trunking", "SSH Forwarding"], exp: "PAT/Masquerade translates internal IP+port tuples onto a single public IP." }
  },
  {
    fault: 'fw',
    uz: { q: "Tashqi foydalanuvchilar `zgulomov.uz` (port 443) ga kirganda so'rov Kerio/Router dan ichki `192.168.1.39` ga o'tishi qaysi qoida?", opts: ["DNAT (Port Forwarding / Virtual Server)", "SNAT", "DHCP Relay", "BGP Route"], exp: "DNAT (Destination NAT / Port Forwarding) tashqi portga kelgan kiruvchi trafikni ichki server IP siga yo'naltiradi." },
    ru: { q: "Какое правило пробрасывает входящий трафик с белого IP:443 на внутренний сервер 192.168.1.39?", opts: ["DNAT (Port Forwarding)", "SNAT", "DHCP Relay", "BGP Route"], exp: "DNAT изменяет адрес назначения входящего пакета на локальный IP сервера." },
    en: { q: "Which rule forwards incoming public port 443 traffic to internal server 192.168.1.39?", opts: ["DNAT (Port Forwarding)", "SNAT", "DHCP Relay", "BGP Route"], exp: "Destination NAT (Port Forwarding) rewrites the destination IP/port to an internal server." }
  },
  {
    fault: 'fw',
    uz: { q: "O'zingizning veb-saytingizni tashqi domendan ofis ichidan ochmoqchi bo'lsangiz ochilmaydi, lekin telefondan (4G) ochiladi. Sabab?", opts: ["NAT Loopback (Hairpin NAT) yoqilmagan", "DNS 53 o'chgan", "Switch kabeli uzilgan", "RAM yetmaydi"], exp: "Ichki tarmoqdan oq IP ga murojaat qilganda paket qaytib ichkariga aylanishi uchun Hairpin NAT / Split DNS kerak." },
    ru: { q: "Сайт открывается из интернета (4G), но не открывается изнутри офиса по домену. Причина?", opts: ["Не настроен Hairpin NAT (NAT Loopback) или Split DNS", "Выключен DNS 53", "Порван кабель", "Мало ОЗУ"], exp: "Hairpin NAT позволяет внутренним клиентам обращаться к локальному серверу через внешний белый IP." },
    en: { q: "Your site works from cellular 4G, but fails to open via domain from inside the office LAN. Why?", opts: ["Missing Hairpin NAT (NAT Loopback) or Split-Horizon DNS", "DNS port 53 down", "Broken cable", "Low RAM"], exp: "Hairpin NAT (or internal Split DNS) is required when LAN hosts hit your public IP." }
  },
  {
    fault: 'fw',
    uz: { q: "WireGuard VPN sozlandi, 'Handshake' o'tgani ko'rinmoqda, lekin ichki resurslar ochilmayapti. Serverda nimani yoqish esdan chiqqan?", opts: ["Linux Kernel IP Forwarding (net.ipv4.ip_forward=1) va NAT/Routing", "Monitor drayverini", "Bluetooth ni", "Audio kodekni"], exp: "Linux VPN shlyuzi trafikni boshqa interfeysga uzatishi uchun net.ipv4.ip_forward=1 yoqilgan bo'lishi shart." },
    ru: { q: "WireGuard VPN подключается (Handshake есть), но пинги за сервер не идут. Что забыли на Linux?", opts: ["Включить форвардинг ядра (net.ipv4.ip_forward=1) и правила маршрутизации/NAT", "Драйвер монитора", "Bluetooth", "Аудиокодек"], exp: "Без ip_forward=1 ядро Linux не пересылает пакеты с wg0 в корпоративную сеть." },
    en: { q: "WireGuard completes a handshake, yet packets cannot reach hosts behind the server. What is missing on Linux?", opts: ["Kernel IP forwarding (net.ipv4.ip_forward=1) and NAT/routing rules", "Display driver", "Bluetooth", "Audio codec"], exp: "Linux drops transit packets between interfaces unless net.ipv4.ip_forward=1 is enabled." }
  },
  {
    fault: 'fw',
    uz: { q: "Firewall qoidalarida eng pastki qator odatda 'Implicit Deny Any' bo'ladi. Birinchi qatorga 'Allow Any -> Any' yozib qo'ysangiz nima bo'ladi?", opts: ["Pastdagi barcha taqiqlovchi qoidalar o'z kuchini yo'qotadi (Top-Down ishlaydi)", "Xavfsizlik maksimal kuchayadi", "Tezlik oshadi", "Hech narsa bo'lmaydi"], exp: "Firewall qoidalari yuqoridan pastga (First Match) tartibda o'qiladi; Allow Any tepada tursa bloklashlar ishlamaydi." },
    ru: { q: "Правила Firewall читаются сверху вниз. Что будет, если наверх поставить 'Allow Any -> Any'?", opts: ["Все запрещающие правила ниже перестанут срабатывать", "Безопасность вырастет", "Ускорится сеть", "Ничего не изменится"], exp: "Файрвол останавливается на первом совпадении (First Match); правило сверху перекрывает все нижние." },
    en: { q: "Firewall rules are evaluated top-down. What happens if 'Allow Any -> Any' is placed as Rule #1?", opts: ["All restrictive rules below it are bypassed", "Security maximizes", "Speed increases", "Nothing changes"], exp: "First-match evaluation means an Allow Any at the top skips all subsequent block rules." }
  },
  {
    fault: 'fw',
    uz: { q: "Linux serverning SSH (22-port) loglarida noma'lum IP lardan minutiga minglab xato parol kiritilmoqda. Qaysi himoya choralari eng to'g'ri?", opts: ["SSH kalit (Key-based Auth) ga o'tish, PasswordAuth o'chirish + Fail2Ban", "SSH ni umuman o'chirib tashlash", "Parolni 12345 qilish", "Monitorni o'chirish"], exp: "SSH Key authentication brute-force ni 100% foydasiz qiladi, Fail2Ban esa tajovuzkor IP larni ban qiladi." },
    ru: { q: "В логах SSH (порт 22) тысячи попыток подбора пароля каждую минуту. Лучшая защита?", opts: ["Вход только по SSH-ключам (отключить пароли) + Fail2Ban", "Полностью удалить SSH", "Поставить пароль 12345", "Выключить экран"], exp: "Аутентификация по ключам исключает брутфорс паролей, а Fail2Ban банит сканеры." },
    en: { q: "SSH logs show thousands of failed password attempts per minute. Best defense?", opts: ["Enforce SSH Key authentication (disable PasswordAuthentication) + Fail2Ban", "Delete SSH permanently", "Use password 12345", "Unplug monitor"], exp: "SSH key auth renders password brute-forcing useless and Fail2Ban jails offending IPs." }
  },
  {
    fault: 'fw',
    uz: { q: "Nega veb-serverlarni to'g'ridan-to'g'ri ichki xodimlar tarmog'iga (LAN) emas, DMZ (Demilitarized Zone) ga joylashtiriladi?", opts: ["Agar tashqaridan veb-server buzilsa ham, hujumchi ichki korporativ LAN va bazalarga kira olmasligi uchun", "Internet tekin bo'lishi uchun", "Kabel qisqarishi uchun", "Elektr tejash uchun"], exp: "DMZ — tashqi internet va ichki maxfiy tarmoq o'rtasidagi bufer zona bo'lib, lateral harakatni to'xtatadi." },
    ru: { q: "Зачем публичные веб-серверы помещают в DMZ, а не в общую офисную сеть LAN?", opts: ["Чтобы при взломе сервера злоумышленник не получил прямой доступ к внутренней LAN", "Для бесплатного интернета", "Для экономии кабеля", "Для экономии тока"], exp: "DMZ изолирует публичные сервисы от защищённой корпоративной сети." },
    en: { q: "Why are public-facing servers placed in a DMZ instead of the internal corporate LAN?", opts: ["If compromised externally, attackers remain isolated from internal LAN databases", "For free internet", "Shorter cables", "Lower power draw"], exp: "A DMZ acts as a segmented buffer zone preventing lateral movement into the internal LAN." }
  },
  {
    fault: 'fw',
    uz: { q: "Sayt HTTPS orqali ochilyapti, lekin brauzer manzil satrida ogohlantirish chiqdi: sahifa ichida ba'zi rasm/skriptlar 'http://' bilan yuklanmoqda. Bu nima?", opts: ["Mixed Content muammosi", "DNS Amplification", "ARP Storm", "BGP Hijack"], exp: "HTTPS sahifada shifrlanmagan HTTP resurs yuklansa brauzer 'Mixed Content' deb ogohlantiradi yoki bloklaydi." },
    ru: { q: "Сайт открывается по HTTPS, но некоторые скрипты внутри страницы грузятся по HTTP, вызывая предупреждение. Как это называется?", opts: ["Mixed Content (смешанный контент)", "DNS Amplification", "ARP Storm", "BGP Hijack"], exp: "Загрузка HTTP-элементов внутри HTTPS-страницы снижает безопасность и помечается как Mixed Content." },
    en: { q: "A site loads over HTTPS, but inner scripts/images load over plain HTTP causing warnings. What is this called?", opts: ["Mixed Content", "DNS Amplification", "ARP Storm", "BGP Hijack"], exp: "Insecure HTTP sub-resources inside an HTTPS page trigger browser Mixed Content warnings." }
  },
  {
    fault: 'fw',
    uz: { q: "Reverse Proxy (Nginx / Kerio) ga Let's Encrypt sertifikatini import qilganda brauzer telefonlarda 'Certificate Chain Incomplete' desa nimani qo'shish kerak?", opts: ["Oraliq sertifikat zanjirini (fullchain.pem / chain.pem)", "Faqat robots.txt ni", "CPU drayverini", "Telnet portini"], exp: "Telefon brauzerlari ishonchli ildiz sertifikatgacha yetib borishi uchun sertifikat bilan birga Intermediate (fullchain) ham yuborilishi kerak." },
    ru: { q: "На ПК сайт открывается, а на телефоне ругается 'Неполная цепочка сертификатов'. Что нужно загрузить на прокси?", opts: ["Промежуточный сертификат (Intermediate / fullchain.pem)", "Файл robots.txt", "Драйвер CPU", "Порт Telnet"], exp: "Мобильным ОС для построения доверия обязательна полная цепочка с Intermediate CA (fullchain)." },
    en: { q: "Desktop browsers trust your HTTPS cert, but mobile browsers fail with 'Incomplete Certificate Chain'. What is missing?", opts: ["The Intermediate CA chain (fullchain.pem)", "robots.txt", "CPU driver", "Telnet port"], exp: "Mobile clients require the server to send intermediate CA certificates via fullchain." }
  },
  {
    fault: 'fw',
    uz: { q: "Foydalanuvchilar saytga `http://` bilan kirganda avtomatik xavfsiz `https://` ga yo'naltirish uchun Nginx da qaysi HTTP status kodi ishlatiladi?", opts: ["301 Moved Permanently (return 301 https://$host$request_uri;)", "404 Not Found", "502 Bad Gateway", "403 Forbidden"], exp: "301 Redirect brauzerlar va qidiruv tizimlariga doimiy HTTPS versiyaga o'tishni bildiradi." },
    ru: { q: "Какой код ответа Nginx используют для автоматического перенаправления с HTTP на HTTPS?", opts: ["301 Moved Permanently", "404 Not Found", "502 Bad Gateway", "403 Forbidden"], exp: "301-й редирект постоянно перенаправляет все HTTP-запросы на шифрованный HTTPS." },
    en: { q: "Which HTTP status code does Nginx return to permanently redirect HTTP traffic to HTTPS?", opts: ["301 Moved Permanently", "404 Not Found", "502 Bad Gateway", "403 Forbidden"], exp: "A 301 redirect instructs browsers and search engines to permanently use HTTPS." }
  },
  {
    fault: 'fw',
    uz: { q: "Saytingizni `<iframe>` ichida begona saytga joylab foydalanuvchilarni aldash (Clickjacking) hujumidan qaysi HTTP header himoya qiladi?", opts: ["X-Frame-Options: SAMEORIGIN (yoki CSP frame-ancestors)", "Content-Encoding: gzip", "Accept-Ranges: bytes", "Server: nginx"], exp: "X-Frame-Options 'SAMEORIGIN' saytni boshqa domenlar iframe ichida ochishini taqiqlaydi." },
    ru: { q: "Какой HTTP-заголовок безопасности защищает сайт от атак Clickjacking через чужой <iframe>?", opts: ["X-Frame-Options: SAMEORIGIN (или CSP frame-ancestors)", "Content-Encoding: gzip", "Accept-Ranges", "Server: nginx"], exp: "X-Frame-Options запрещает сторонним сайтам встраивать ваш ресурс во фрейм." },
    en: { q: "Which HTTP security header prevents Clickjacking by blocking external sites from embedding your page in an <iframe>?", opts: ["X-Frame-Options: SAMEORIGIN (or CSP frame-ancestors)", "Content-Encoding: gzip", "Accept-Ranges", "Server: nginx"], exp: "X-Frame-Options blocks unauthorized cross-origin iframe embedding." }
  },
  {
    fault: 'fw',
    uz: { q: "Ikkita filial orasida IPsec Site-to-Site VPN qurildi, lekin IKE Phase 1 (ISAKMP) o'tmayapti. Nimani tekshirish kerak?", opts: ["UDP 500/4500 portlar ochiqligini va Pre-Shared Key / Encryption mosligini", "HTTP 80-portni", "VLAN 10 nomini", "MySQL bazani"], exp: "IPsec IKE Phase 1 UDP 500 (NAT-T uchun 4500) va bir xil shifrlash parametrlari (AES/SHA/DH) hamda kalitni talab qiladi." },
    ru: { q: "При настройке Site-to-Site IPsec VPN не проходит IKE Phase 1. Что проверить в первую очередь?", opts: ["Открытость портов UDP 500/4500, совпадение PSK и параметров шифрования", "Порт HTTP 80", "Имя VLAN 10", "Базу MySQL"], exp: "IKEv1/IKEv2 работает по UDP 500/4500 и требует полного совпадения криптопрофиля и ключа." },
    en: { q: "Site-to-Site IPsec VPN fails at IKE Phase 1. What must you verify first?", opts: ["UDP 500/4500 firewall access, matching Pre-Shared Key & crypto proposals", "HTTP port 80", "VLAN 10 name", "MySQL database"], exp: "IKE Phase 1 requires UDP 500/4500 open and identical cipher/PSK settings on both peers." }
  },
  {
    fault: 'fw',
    uz: { q: "Korporativ tarmoqda 802.1X NAC (Network Access Control) yoqilgan. Buning asosiy vazifasi nima?", opts: ["Switch portiga ulangan har bir qurilmadan avval sertifikat/login (RADIUS) talab qilish, begonalarga ruxsat bermaslik", "Monitor rangini sozlash", "Kabel tezligini pasaytirish", "Klaviatura yoritish"], exp: "802.1X tarmoq rozetkasiga ruxsatsiz noutbuk ulanganda RADIUS/AD tekshiruvidan o'tmaguncha tarmoqqa kirishni yopadi." },
    ru: { q: "Зачем в корпоративной сети внедряют 802.1X NAC (RADIUS) на портах коммутаторов?", opts: ["Аутентификация каждого устройства до выдачи доступа к сети", "Настройка цветов монитора", "Замедление кабеля", "Подсветка клавиатуры"], exp: "802.1X блокирует порт до прохождения проверки сертификата или логина через RADIUS." },
    en: { q: "What is the primary security role of 802.1X NAC (with RADIUS) on switch ports?", opts: ["Authenticating every connected device before granting LAN access", "Adjusting display colors", "Throttling copper", "Keyboard backlighting"], exp: "802.1X blocks unauthorized devices at the port level until RADIUS authentication succeeds." }
  },
  {
    fault: 'fw',
    uz: { q: "Veb-sayt formasiga `' OR '1'='1` kabi matn kiritib ma'lumotlar bazasini buzishga urinish qanday hujum va nima himoya qiladi?", opts: ["SQL Injection (SQLi) — Prepared Statements + WAF", "DDoS Flood — RSTP", "ARP Spoof — SFP", "Phishing — UPS"], exp: "Parametrli so'rovlar (Prepared Statements) va Web Application Firewall (WAF) SQLi hujumlarini bloklaydi." },
    ru: { q: "Попытка взлома базы через ввод `' OR '1'='1` в форму сайта — как это называется и что защищает?", opts: ["SQL Injection (SQLi) — параметризованные запросы + WAF", "DDoS Flood — RSTP", "ARP Spoof — SFP", "Phishing — UPS"], exp: "Prepared Statements и WAF полностью блокируют инъекцию SQL-кода." },
    en: { q: "Submitting `' OR '1'='1` into a login form to bypass auth is what attack, and how is it prevented?", opts: ["SQL Injection (SQLi) — Prepared Statements + WAF", "DDoS Flood — RSTP", "ARP Spoof — SFP", "Phishing — UPS"], exp: "Parameterized queries and WAF rules neutralize SQL injection payloads." }
  },
  {
    fault: 'fw',
    uz: { q: "Xavfsizlik auditida Linux serverda 22, 80, 443 dan tashqari 3306 (MySQL) porti ham tashqi internetga (`0.0.0.0:3306`) ochiq qolib ketgani aniqlandi. Nima qilasiz?", opts: ["MySQL ni faqat 127.0.0.1 ga bog'lash va Firewallda 3306 ni tashqariga yopish", "Saytni o'chirish", "Parolni qisqartirish", "Port 80 ni yopish"], exp: "Ma'lumotlar bazasi portlari hech qachon tashqi internetga ochiq bo'lmasligi kerak (faqat localhost yoki VPN)." },
    ru: { q: "Аудит показал, что порт БД MySQL (3306) слушает на 0.0.0.0 и открыт в интернет. Ваши действия?", opts: ["Привязать MySQL к 127.0.0.1 и закрыть порт 3306 в Firewall снаружи", "Удалить сайт", "Упростить пароль", "Закрыть порт 80"], exp: "Базы данных нельзя светить в публичную сеть — доступ только локально или через VPN." },
    en: { q: "An audit reveals MySQL (port 3306) is listening publicly on 0.0.0.0. What is the correct remediation?", opts: ["Bind MySQL to 127.0.0.1 and block external port 3306 in the Firewall", "Shut down the website", "Shorten password", "Close port 80"], exp: "Databases must only accept local or VPN/private-subnet connections, never the public internet." }
  },
  {
    fault: 'fw',
    uz: { q: "SSL/TLS sertifikatlarni qo'lda har 90 kunda almashtirmaslik uchun Certbot da avtomatik yangilash qanday tekshiriladi?", opts: ["certbot renew --dry-run", "ping certbot", "rm -rf /etc/letsencrypt", "fdisk -l"], exp: "'certbot renew --dry-run' yangilanish jarayoni xatosiz ishlashini test qilib beradi (systemd timer har kun tekshiradi)." },
    ru: { q: "Как проверить, что автообновление Let's Encrypt сертификатов через Certbot сработает корректно?", opts: ["certbot renew --dry-run", "ping certbot", "rm -rf /etc/letsencrypt", "fdisk -l"], exp: "Флаг --dry-run безопасно тестирует продление сертификата без лимитов Let's Encrypt." },
    en: { q: "How do you test that automatic Let's Encrypt renewal via Certbot works properly?", opts: ["certbot renew --dry-run", "ping certbot", "rm -rf /etc/letsencrypt", "fdisk -l"], exp: "Running 'certbot renew --dry-run' simulates renewal without hitting production rate limits." }
  },
  {
    fault: 'fw',
    uz: { q: "Kerio Control yoki pfSense firewallda trafikni faqat ruxsat etilgan saytlar/protokollarga ochib, qolgan barchasini yopish tamoyili nima deyiladi?", opts: ["Zero Trust / Default Deny (Whitelist)", "Open Relay", "Promiscuous Mode", "Split Tunnel"], exp: "Default Deny (Zero Trust) tamoyilida faqat zarur bo'lgan port va xizmatlargina ochiladi." },
    ru: { q: "Как называется принцип безопасности, при котором всё запрещено по умолчанию и открыты только нужные правила?", opts: ["Default Deny / Zero Trust (белый список)", "Open Relay", "Promiscuous Mode", "Split Tunnel"], exp: "Принцип минимальных привилегий (Default Deny) минимизирует поверхность атаки." },
    en: { q: "What is the security model where all traffic is blocked by default and only explicitly needed rules are allowed?", opts: ["Default Deny / Zero Trust (Allowlist)", "Open Relay", "Promiscuous Mode", "Split Tunnel"], exp: "Default Deny minimizes attack surface by permitting only explicitly required ports/flows." }
  },
  {
    fault: 'fw',
    uz: { q: "Hujumchi tashqi IP larni o'zgartirib (spoofed IP), ochiq DNS resolverlarga kichik so'rov yuborib, jabrlanuvchiga 50 barobar katta javob oqimini yo'naltirdi. Bu nima?", opts: ["DNS Amplification DDoS hujumi", "SQL Injection", "MAC Spoofing", "Man-in-the-Browser"], exp: "Ochiq DNS/NTP serverlar kichik so'rovga katta javob berib DDoS ni kuchaytiradi (Amplification)." },
    ru: { q: "Атакующий шлёт мелкие запросы с подменным IP жертвы на открытые DNS-резолверы, обрушивая огромный трафик ответа. Что это?", opts: ["DNS Amplification DDoS-атака", "SQL Injection", "MAC Spoofing", "Man-in-the-Browser"], exp: "Усиление трафика через открытые UDP-сервисы (DNS/NTP) называется Amplification DDoS." },
    en: { q: "Attackers send tiny spoofed DNS requests to open resolvers to flood a victim with huge replies. What is this?", opts: ["DNS Amplification DDoS", "SQL Injection", "MAC Spoofing", "Man-in-the-Browser"], exp: "Open UDP resolvers amplify small spoofed requests into massive volumetric floods." }
  },
  {
    fault: 'fw',
    uz: { q: "Xodim shubhali pochta orqali kelgan faylni ochib yubordi va kompyuterdagi barcha hujjatlar shifrlanib, pul talab qilina boshladi. Birinchi tezkor harakat?", opts: ["Zararlangan PC ni darhol tarmoqdan uzish (kabel/Wi-Fi) va o'zgarmas (offline) zaxira nusxani tekshirish", "Kompyuterni qayta-qayta yoqib o'chirish", "Antivirusni o'chirish", "Xabarni hammaga tarqatish"], exp: "Ransomware tarmoq papkalari (SMB) orqali boshqa serverlarga tarqalmasligi uchun qurilmani darhol tarmoqdan uzish kerak!" },
    ru: { q: "Сотрудник открыл вирус и все файлы начали шифроваться (Ransomware). Самое первое действие?", opts: ["Немедленно отключить заражённый ПК от сети (кабель/Wi-Fi) и проверить изолированные бэкапы", "Перезагружать ПК 10 раз", "Отключить антивирус", "Разослать файл коллегам"], exp: "Изоляция от сети предотвращает шифрование общих сетевых папок (SMB) и соседних серверов." },
    en: { q: "A workstation starts encrypting local and shared files after opening an attachment (Ransomware). First action?", opts: ["Immediately disconnect the infected host from the network and verify offline backups", "Reboot repeatedly", "Disable antivirus", "Forward the attachment"], exp: "Immediate network isolation stops ransomware from encrypting mapped network shares and servers." }
  },
  {
    fault: 'fw',
    uz: { q: "Ma'lumotlarni zaxiralashda oltin qoida — '3-2-1 Backup Strategy' nimani anglatadi?", opts: ["3 ta nusxa, 2 xil tashuvchi (disk/NAS), 1 tasi tashqarida/izolyatsiyada (offline/cloud)", "3 soatda 2 ta serverni 1 marta o'chirish", "3 ta parol, 2 ta router, 1 ta monitor", "3 ta kabel, 2 ta switch"], exp: "3-2-1 qoidasi yong'in, ransomware yoki disk kuyishida ham kamida 1 ta xavfsiz nusxa qolishini kafolatlaydi." },
    ru: { q: "Что означает золотое правило резервного копирования '3-2-1'?", opts: ["3 копии данных, на 2 разных носителях, 1 копия хранится удалённо / офлайн", "3 часа, 2 сервера, 1 отключение", "3 пароля, 2 роутера", "3 кабеля, 2 свича"], exp: "Правило 3-2-1 гарантирует восстановление даже при поломке NAS или атаке шифровальщика." },
    en: { q: "What does the industry-standard '3-2-1 Backup Rule' stand for?", opts: ["3 copies of data, on 2 different media types, with 1 copy kept offsite/offline", "3 hours, 2 servers, 1 reboot", "3 passwords, 2 routers", "3 cables, 2 switches"], exp: "3-2-1 protects backups against hardware loss, disasters, and ransomware encryption." }
  },
  {
    fault: 'fw',
    uz: { q: "Serverga tashqi IP dan kirishda faqat Office IP si ruxsatli bo'lishi, qolgan dunyoga esa SSH yopiq turishi uchun UFW da qaysi qoida yoziladi?", opts: ["ufw allow from <OFIS_IP> to any port 22", "ufw allow 22", "ufw disable", "ufw delete 443"], exp: "SSH portini faqat ma'lum statik IP ga (yoki VPN ga) cheklash serverni dunyo skanerlaridan yashiradi." },
    ru: { q: "Как в UFW разрешить подключение по SSH (порт 22) только с одного офисного IP, закрыв для остальных?", opts: ["ufw allow from <OFFICE_IP> to any port 22", "ufw allow 22", "ufw disable", "ufw delete 443"], exp: "Ограничение доступа к SSH по белому IP или VPN полностью убирает лишний риск." },
    en: { q: "How do you configure UFW so SSH (port 22) is accessible ONLY from your office IP?", opts: ["ufw allow from <OFFICE_IP> to any port 22", "ufw allow 22", "ufw disable", "ufw delete 443"], exp: "IP-allowlisting SSH restricts management access strictly to trusted endpoints." }
  },
  {
    fault: 'fw',
    uz: { q: "Hozirgi zamonaviy HTTPS ulanishda qaysi TLS versiyalari eskirgan va xavfsiz emas deb o'chirilishi shart?", opts: ["TLS 1.0 va TLS 1.1 (faqat TLS 1.2 va TLS 1.3 qoldiriladi)", "TLS 1.3", "HTTPS 443", "SSH v2"], exp: "TLS 1.0 va 1.1 kriptografik zaifliklarga ega; zamonaviy Nginx faqat TLSv1.2 va TLSv1.3 ni yoqadi." },
    ru: { q: "Какие устаревшие версии протокола TLS нужно отключать на веб-сервере Nginx?", opts: ["TLS 1.0 и TLS 1.1 (оставлять только TLS 1.2 и 1.3)", "TLS 1.3", "HTTPS 443", "SSH v2"], exp: "TLS 1.0/1.1 признаны уязвимыми; поддерживаются только TLSv1.2 и TLSv1.3." },
    en: { q: "Which deprecated TLS versions must be disabled in modern Nginx configs?", opts: ["TLS 1.0 and TLS 1.1 (allow TLS 1.2 & TLS 1.3 only)", "TLS 1.3", "HTTPS 443", "SSH v2"], exp: "TLS 1.0 and 1.1 have known cryptographic flaws; modern security mandates TLS 1.2+." }
  },
  {
    fault: 'fw',
    uz: { q: "Tashqi `nmap` skaneri `zgulomov.uz` da 22-portni 'filtered' deb ko'rsatyapti. 'closed' va 'filtered' farqi nimada?", opts: ["filtered — Firewall paketni DROP qilyapti (javob bermayapti); closed — port ochiq emas lekin RST qaytaryapti", "filtered — port hamma uchun ochiq", "closed — SSL bor", "Farqi yo'q"], exp: "Firewall DROP rejimi paketga umuman javob bermaydi, shuning uchun skaner portni 'filtered' deb ko'radi." },
    ru: { q: "В чём разница статусов порта 'filtered' и 'closed' при сканировании через nmap?", opts: ["filtered — Firewall отбрасывает пакеты (DROP); closed — хост отвечает RST, но служба не слушает", "filtered — порт полностью открыт", "closed — есть SSL", "Разницы нет"], exp: "При политике DROP файрвола nmap не получает ответа и помечает порт как filtered." },
    en: { q: "In an nmap scan, what is the difference between a 'filtered' port and a 'closed' port?", opts: ["filtered = firewall drops packets silently; closed = host replies RST with no service listening", "filtered = wide open", "closed = TLS active", "No difference"], exp: "Filtered means a firewall is dropping probes; closed means packets reach the host with no listener." }
  }
);

// Batch 4: Linux, Nginx, Docker, Kubernetes, Ansible, Grafana & Hardware (76-100)
window.NETLAB_QUIZ_POOL.push(
  {
    fault: 'srv',
    uz: { q: "Linux serverda Docker konteyner 'Up' holatda, lekin tashqaridan 443-portga kirib bo'lmayapti. Nimani tekshirasiz?", opts: ["Docker port mapping (-p 443:443) va UFW/iptables Firewall qoidasini", "Klaviatura tilini", "PNG rasmlar nomini", "Brauzer tarixini"], exp: "Konteyner ishlasa ham, port tashqariga bog'lanmagan (-p) yoki Firewall 443-portni bloklayotgan bo'ladi." },
    ru: { q: "Контейнер Docker на сервере в статусе 'Up', но извне на порт 443 не заходит. Что проверить?", opts: ["Проброс портов (-p 443:443) и правила Firewall (UFW/iptables)", "Раскладку клавиатуры", "Имена картинок", "Очистку кэша браузера"], exp: "Если контейнер запущен, доступ снаружи блокирует отсутствие -p или правило файрвола." },
    en: { q: "A Docker container is 'Up' on Linux, but external connections to port 443 time out. What do you inspect?", opts: ["Docker port mapping (-p 443:443) and Firewall (UFW/iptables)", "Keyboard layout", "Image filenames", "Browser history"], exp: "Port 443 must be published (-p) and permitted through the host firewall." }
  },
  {
    fault: 'srv',
    uz: { q: "Nginx konfigini tahrirlagandan keyin 'systemctl reload nginx' ishlamay xato berdi. Sababi 'unknown directive' ekan. Faylni qanday tekshirasiz?", opts: ["nginx -t (sintaksis test komandasi) va UTF-8 BOM yo'qligini tekshirish", "chmod 777 / -R", "rm -rf /etc/nginx", "ping localhost"], exp: "Har bir tahrirdan keyin 'nginx -t' xato qatorini aniq ko'rsatadi; Windows dan ko'chganda UTF-8 BOM ham xato beradi." },
    ru: { q: "После правки конфига Nginx не перезагружается. Какая команда покажет точную строку с ошибкой?", opts: ["nginx -t (плюс проверить отсутствие UTF-8 BOM)", "chmod 777 / -R", "rm -rf /etc/nginx", "ping localhost"], exp: "Команда 'nginx -t' проверяет синтаксис конфигурации до перезапуска рабочего процесса." },
    en: { q: "Nginx reload fails after editing a site config. Which command pinpoints the exact syntax error?", opts: ["nginx -t (and check for stray UTF-8 BOM bytes)", "chmod 777 / -R", "rm -rf /etc/nginx", "ping localhost"], exp: "'nginx -t' validates config syntax and prints the exact failing file and line number." }
  },
  {
    fault: 'srv',
    uz: { q: "Linux serverda `df -h` 40% bo'sh joy borligini ko'rsatyapti, lekin tizim 'No space left on device' deb yangi fayl yaratmayapti! Sabab?", opts: ["Inode'lar 100% to'lgan (df -i bilan tekshiriladi — millionlab kichik kesh/log fayllar)", "Kabel uzilgan", "DNS o'chgan", "Monitor kichik"], exp: "Diskda joy bo'lsa ham, har bir kichik fayl bitta Inode oladi; 'df -i' 100% bo'lganda fayl yaratib bo'lmaydi." },
    ru: { q: "На Linux команда 'df -h' показывает 40% свободного места, но сервер пишет 'No space left on device'. Причина?", opts: ["Закончились Inode (проверка через 'df -i' — миллионы мелких файлов)", "Порван кабель", "Упал DNS", "Маленький экран"], exp: "Когда миллионы мелких файлов исчерпывают все индексные дескрипторы (inode), новые файлы не создаются." },
    en: { q: "'df -h' shows 40% free disk space on Linux, yet creating files fails with 'No space left on device'. Why?", opts: ["Inodes are 100% exhausted (verify with 'df -i')", "Cable cut", "DNS down", "Small display"], exp: "Millions of tiny files can exhaust all filesystem inodes even with gigabytes remaining." }
  },
  {
    fault: 'srv',
    uz: { q: "Nginx Reverse Proxy ortidagi backend (Node/Python/PHP) o'chib qolsa, foydalanuvchi ekranida qaysi HTTP xato kodi chiqadi?", opts: ["502 Bad Gateway", "200 OK", "404 Not Found", "301 Redirect"], exp: "502 Bad Gateway — Nginx ishlayapti, lekin orqadagi upstream/backend servis javob bermayotganini bildiradi." },
    ru: { q: "Какую ошибку отдаёт Nginx Reverse Proxy, если стоящий за ним backend-сервис упал?", opts: ["502 Bad Gateway", "200 OK", "404 Not Found", "301 Redirect"], exp: "Код 502 означает, что прокси не получил корректного ответа от upstream-сервера." },
    en: { q: "What HTTP error does Nginx Reverse Proxy return when its upstream backend app crashes?", opts: ["502 Bad Gateway", "200 OK", "404 Not Found", "301 Redirect"], exp: "502 Bad Gateway means the proxy received no valid response from the upstream service." }
  },
  {
    fault: 'srv',
    uz: { q: "Linux serverda `nginx.service` ishga tushmayapti. Sababini aniq logdan o'qish uchun qaysi komanda yoziladi?", opts: ["journalctl -u nginx -n 50 --no-pager", "ls /home", "ping 1.1.1.1", "mkdir test"], exp: "systemd xizmatlarining batafsil xato loglari 'journalctl -u <service>' orqali ko'riladi." },
    ru: { q: "Какой командой просмотреть последние логи ошибок упавшего сервиса systemd (например nginx)?", opts: ["journalctl -u nginx -n 50 --no-pager", "ls /home", "ping 1.1.1.1", "mkdir test"], exp: "journalctl выводит системный журнал конкретного юнита systemd со всеми причинами сбоя." },
    en: { q: "Which command shows detailed failure logs for a crashed systemd service such as nginx?", opts: ["journalctl -u nginx -n 50 --no-pager", "ls /home", "ping 1.1.1.1", "mkdir test"], exp: "journalctl filters systemd journal logs directly to the specific unit." }
  },
  {
    fault: 'srv',
    uz: { q: "Docker konteyner o'chirilib qayta yaratilganda ma'lumotlar bazasi (PostgreSQL/MySQL) ma'lumotlari yo'qolib ketmasligi uchun nima ishlatiladi?", opts: ["Docker Volumes (-v) yoki Bind Mounts", "RUN echo 'save'", "EXPOSE 80", "docker rmi"], exp: "Konteyner ichidagi qatlam vaqtinchalik; doimiy saqlash uchun Docker Volume ulanishi shart." },
    ru: { q: "Что используют в Docker, чтобы данные базы (PostgreSQL/MySQL) сохранялись после удаления/обновления контейнера?", opts: ["Docker Volumes (-v) или Bind Mounts", "RUN echo 'save'", "EXPOSE 80", "docker rmi"], exp: "Тома (Volumes) выносят данные за пределы эфемерного слоя контейнера." },
    en: { q: "What ensures database data inside Docker persists when a container is recreated?", opts: ["Docker Volumes (-v) or Bind Mounts", "RUN echo 'save'", "EXPOSE 80", "docker rmi"], exp: "Volumes store persistent data outside the container's writable lifecycle layer." }
  },
  {
    fault: 'srv',
    uz: { q: "Kubernetes da Pod doimiy ravishda 'CrashLoopBackOff' holatiga tushib qolyapti. Muammoni tekshirish uchun ilk 2 ta komanda?", opts: ["kubectl logs <pod> --previous va kubectl describe pod <pod>", "kubectl delete cluster", "docker build .", "reboot"], exp: "'logs --previous' oldingi qulash xatosini, 'describe pod' esa Events (OOMKilled/Probe fail) ni ko'rsatadi." },
    ru: { q: "Под в Kubernetes ушёл в 'CrashLoopBackOff'. Какие две команды сразу раскроют причину?", opts: ["kubectl logs <pod> --previous и kubectl describe pod <pod>", "kubectl delete cluster", "docker build .", "reboot"], exp: "Флаг --previous покажет вывод упавшего контейнера, а describe раскроет события K8s (OOMKilled и т.п.)." },
    en: { q: "A Kubernetes Pod is stuck in 'CrashLoopBackOff'. Which two commands diagnose the crash?", opts: ["kubectl logs <pod> --previous and kubectl describe pod <pod>", "kubectl delete cluster", "docker build .", "reboot"], exp: "'logs --previous' reads the crashed container output and 'describe' reveals kubelet events." }
  },
  {
    fault: 'srv',
    uz: { q: "Kubernetes Pod 'OOMKilled (Exit Code 137)' bilan o'lyapti. Buning ma'nosi nima?", opts: ["Konteyner o'ziga ajratilgan RAM limitidan oshib ketgan (Out Of Memory)", "Kabel uzilgan", "SSL muddati tugagan", "DNS o'chgan"], exp: "Exit Code 137 = SIGKILL; Kubernetes limits.memory oshib ketganda yadro OOM Killer orqali podni to'xtatadi." },
    ru: { q: "Контейнер завершается с ошибкой 'OOMKilled (Exit Code 137)'. Что это значит?", opts: ["Превышен лимит оперативной памяти (Out Of Memory)", "Порван кабель", "Истёк SSL", "Отключён DNS"], exp: "Ядро принудительно убивает процесс кодом 137 при выходе за пределы cgroups memory limit." },
    en: { q: "A container terminates with 'OOMKilled (Exit Code 137)'. What caused this?", opts: ["The container exceeded its memory limit (Out Of Memory)", "Cable unplugged", "SSL expired", "DNS stopped"], exp: "Exit code 137 indicates SIGKILL from the kernel OOM Killer due to memory limit exhaustion." }
  },
  {
    fault: 'srv',
    uz: { q: "Kubernetes klasterida tashqi HTTP/HTTPS domenlar (masalan `zgulomov.uz`) ni ichki Service larni yo'naltirish uchun qaysi obyekt ishlatiladi?", opts: ["Ingress (Ingress Controller bilan)", "ConfigMap", "DaemonSet", "CronJob"], exp: "Ingress Layer-7 (Host/Path routing va TLS terminatsiya) ni bitta tashqi LoadBalancer orqali boshqaradi." },
    ru: { q: "Какой объект Kubernetes управляет входящим HTTP/HTTPS трафиком по доменам и TLS-сертификатами?", opts: ["Ingress (в связке с Ingress Controller)", "ConfigMap", "DaemonSet", "CronJob"], exp: "Ingress маршрутизирует трафик L7 по доменным именам и путям к нужным Service." },
    en: { q: "Which Kubernetes resource routes external HTTP/HTTPS hostnames and paths to internal Services?", opts: ["Ingress (with an Ingress Controller)", "ConfigMap", "DaemonSet", "CronJob"], exp: "Ingress manages L7 HTTP/HTTPS virtual-host routing and TLS termination." }
  },
  {
    fault: 'srv',
    uz: { q: "50 ta Linux serverga bir vaqtda Nginx o'rnatib konfiguratsiyani yangilash uchun agent-o'rnatishni talab qilmaydigan (SSH orqali) vosita?", opts: ["Ansible (IaC Playbooks)", "Adobe Photoshop", "Excel Macro", "Paint"], exp: "Ansible Agentless (hech qanday agent o'rnatmasdan, faqat SSH + YAML playbook orqali) yuzlab serverlarni boshqaradi." },
    ru: { q: "Какой инструмент автоматизации (IaC) управляет 50 Linux-серверами без установки агентов — чисто по SSH?", opts: ["Ansible (YAML Playbooks)", "Adobe Photoshop", "Excel", "Paint"], exp: "Ansible работает по SSH (agentless) и идемпотентно настраивает парки серверов." },
    en: { q: "Which agentless Infrastructure-as-Code tool configures 50 Linux servers over plain SSH?", opts: ["Ansible (YAML Playbooks)", "Adobe Photoshop", "Excel", "Paint"], exp: "Ansible uses SSH and Python without requiring persistent agents on managed nodes." }
  },
  {
    fault: 'srv',
    uz: { q: "Ansible playbook da 'Idempotency' (Idempotentlik) tushunchasi nimani anglatadi?", opts: ["Playbookni 1 marta ham, 10 marta ham ishlatsangiz natija bir xil bo'ladi va keraksiz o'zgarish qilmaydi", "Har safar serverni o'chirib yoqadi", "Fayllarni 10 nusxa ko'paytiradi", "Parolni tasodifiy almashtiradi"], exp: "Idempotentlik Ansible ning asosi: faqat holat farq qilsagina o'zgarish kiritadi ('changed: 0' agar hammasi joyida bo'lsa)." },
    ru: { q: "Что означает понятие 'идемпотентность' (Idempotency) в Ansible?", opts: ["Повторный запуск плейбука приведёт к тому же состоянию без лишних изменений", "Перезагрузка при каждом запуске", "Дублирование файлов", "Случайный сброс паролей"], exp: "Если система уже в нужном состоянии, Ansible ничего не меняет (changed=0)." },
    en: { q: "What does 'Idempotency' mean in Ansible playbooks?", opts: ["Running the playbook repeatedly yields the exact same desired state without redundant changes", "Reboots every run", "Duplicates files", "Randomizes passwords"], exp: "Idempotency guarantees tasks only make changes when actual state drifts from desired state." }
  },
  {
    fault: 'srv',
    uz: { q: "Prometheus va Grafana monitoring tizimida ma'lumotlar qaysi model bo'yicha yig'iladi?", opts: ["Prometheus server 'Pull' (HTTP /metrics dan o'zi tortib olish) usulida", "Telegram bot orqali", "SMTP xat yozish bilan", "CD-ROM orqali"], exp: "Prometheus target larning `/metrics` endpointlariga belgilangan intervalda so'rov yuborib (scrape) metrikalarni yig'adi." },
    ru: { q: "По какой модели Prometheus собирает метрики с серверов (exporters) для графиков в Grafana?", opts: ["Pull-модель (опрос HTTP /metrics эндпоинтов)", "Через Telegram-бота", "По SMTP", "С CD-ROM"], exp: "Prometheus сам опрашивает (scrape) настроенные эндпоинты экспортеров по HTTP." },
    en: { q: "How does Prometheus primarily collect metrics from targets for Grafana dashboards?", opts: ["Pull model (scraping HTTP /metrics endpoints)", "Telegram bot", "SMTP emails", "CD-ROM"], exp: "Prometheus periodically scrapes exposed HTTP /metrics endpoints from exporters." }
  },
  {
    fault: 'srv',
    uz: { q: "Linux serverlarning CPU, RAM, Disk I/O va Network grafiklarini Prometheus ga uzatish uchun serverlarga qaysi exporter o'rnatiladi?", opts: ["node_exporter", "mysql_client", "vlc_player", "winrar"], exp: "Prometheus 'node_exporter' (9100-port) OS darajasidagi barcha apparat metrikalarini taqdim etadi." },
    ru: { q: "Какой экспортер ставят на Linux-серверы для сбора метрик CPU, RAM, дисков и сети в Prometheus?", opts: ["node_exporter", "mysql_client", "vlc_player", "winrar"], exp: "node_exporter открывает системные метрики Linux на стандартном порту 9100." },
    en: { q: "Which Prometheus exporter collects Linux host CPU, RAM, disk I/O, and network metrics?", opts: ["node_exporter", "mysql_client", "vlc_player", "winrar"], exp: "node_exporter exposes OS hardware and kernel metrics on port 9100." }
  },
  {
    fault: 'srv',
    uz: { q: "Sayt sahifalari hajmini tarmoqda 70-80% gacha kichraytirib, telefonlarda tezkor ochilishini ta'minlaydigan Nginx siqish texnologiyasi?", opts: ["gzip / brotli compression (gzip on;)", "tar -cvf", "base64 encode", "tcpdump"], exp: "Nginx da 'gzip on;' HTML, CSS va JS fayllarini siqib yuboradi, trafikni keskin kamaytiradi." },
    ru: { q: "Какая опция Nginx сжимает текстовые файлы (HTML/CSS/JS) на лету, уменьшая трафик на 70-80%?", opts: ["gzip / brotli сжатие (gzip on;)", "tar -cvf", "base64", "tcpdump"], exp: "Включение GZIP ускоряет загрузку сайта особенно на мобильном интернете." },
    en: { q: "Which Nginx setting compresses HTML/CSS/JS responses by 70-80% for faster page loads?", opts: ["gzip / brotli compression (gzip on;)", "tar -cvf", "base64", "tcpdump"], exp: "HTTP compression shrinks text assets in transit, drastically speeding up mobile loads." }
  },
  {
    fault: 'srv',
    uz: { q: "RAID 1 (Mirror) va RAID 5 ning asosiy farqi nimada? Qaysi birida 2 ta disk bo'lsa yetarli va 100% ko'zgu nusxa olinadi?", opts: ["RAID 1 — 2 ta diskda 1:1 ko'zgu nusxa; RAID 5 kamida 3 ta disk talab qiladi", "RAID 0 — eng xavfsiz zaxira", "RAID 1 da 10 ta disk shart", "Farqi yo'q"], exp: "RAID 1 (Mirroring) ikkita diskda ma'lumotni aynan nusxalaydi; 1 ta disk kuysa ham server to'xtamaydi (RAID 0 da esa zaxira yo'q!)." },
    ru: { q: "В чём ключевое отличие RAID 1 (Mirror) от RAID 0 (Stripe) и RAID 5?", opts: ["RAID 1 дублирует данные на 2 дисках; RAID 0 не даёт надёжности; RAID 5 требует от 3 дисков", "RAID 0 самый надёжный", "RAID 1 требует 10 дисков", "Разницы нет"], exp: "RAID 1 — зеркалирование; при отказе одного из двух дисков данные полностью целы." },
    en: { q: "How does RAID 1 differ from RAID 0 and RAID 5?", opts: ["RAID 1 mirrors 2 disks (redundancy); RAID 0 has no redundancy; RAID 5 needs 3+ disks", "RAID 0 is fault-tolerant", "RAID 1 needs 10 disks", "No difference"], exp: "RAID 1 mirrors data across 2 drives so a single drive failure causes zero data loss." }
  },
  {
    fault: 'srv',
    uz: { q: "Serverxonada elektr qisqa muddatga o'chib qolganda serverlar, switchlar va NAS zaxira tizimlari yumshoq o'chishi (Graceful Shutdown) uchun nima o'rnatiladi?", opts: ["Online Double-Conversion UPS (IBP) + NUT / SNMP monitoring", "Oddiy udlinitel", "Faqat quyosh oynasi", "Ventilyator"], exp: "UPS elektr uzilganda batareyadan quvvat beradi va NUT/SNMP orqali serverlarni ma'lumot buzilmasdan o'chiradi." },
    ru: { q: "Что защищает серверную от резкого отключения света и обеспечивает безопасный Graceful Shutdown?", opts: ["Online ИБП (UPS) + мониторинг по SNMP/NUT", "Обычный тройник", "Оконное стекло", "Вентилятор"], exp: "ИБП держит нагрузку на батареях и посылает сигнал серверу на корректное завершение работы." },
    en: { q: "What protects rack servers from sudden blackouts and triggers clean graceful shutdowns?", opts: ["Online UPS with NUT / SNMP power monitoring", "Basic power strip", "Window tint", "Desk fan"], exp: "An Online UPS bridges outages and triggers graceful shutdown before batteries deplete." }
  },
  {
    fault: 'srv',
    uz: { q: "Linux da bir faylni tahrirlayotganda yoki o'chirayotganda 'Permission denied' chiqsa, fayl huquqini (`rwxr-xr-x`) qaysi komanda o'zgartiradi?", opts: ["chmod (va egasini chown)", "mkdir", "ifconfig", "curl"], exp: "chmod ruxsat bitlarini (o'qish/yozish/bajarish), chown esa fayl egasini (masalan www-data) belgilaydi." },
    ru: { q: "Какая команда меняет права доступа к файлу (rwxr-xr-x) в Linux, а какая — владельца файла?", opts: ["chmod (права) и chown (владелец)", "mkdir и rmdir", "ifconfig и route", "curl и wget"], exp: "chmod управляет битами прав доступа, chown назначает пользователя и группу-владельца." },
    en: { q: "Which Linux commands change file permissions (rwxr-xr-x) and file ownership respectively?", opts: ["chmod (permissions) and chown (ownership)", "mkdir and rmdir", "ifconfig and route", "curl and wget"], exp: "chmod modifies rwx permission bits while chown assigns user/group owners." }
  },
  {
    fault: 'srv',
    uz: { q: "Har kuni tungi soat 03:00 da ma'lumotlar bazasidan avtomatik backup olish uchun Linux da qaysi rejalashtiruvchi (scheduler) ishlatiladi?", opts: ["Cron (crontab -e) yoki systemd timers", "nano", "top", "nmap"], exp: "Cron/systemd timer lar backup, log tozalash va sertifikat tekshiruvlarini belgilangan jadvalda avtomatik bajaradi." },
    ru: { q: "Какой встроенный планировщик Linux запускает скрипты резервного копирования строго в 03:00 ночи?", opts: ["Cron (crontab -e) или systemd timers", "nano", "top", "nmap"], exp: "Crontab и systemd-таймеры автоматизируют ночные бэкапы и задачи обслуживания." },
    en: { q: "Which built-in Linux scheduler automates running a backup script nightly at 03:00 AM?", opts: ["Cron (crontab -e) or systemd timers", "nano", "top", "nmap"], exp: "Cron jobs and systemd timers run recurring automation tasks on schedule." }
  },
  {
    fault: 'srv',
    uz: { q: "GitLab CI/CD pipeline (`.gitlab-ci.yml`) da kod `git push` qilingandan keyin avtomatik test, build va serverga deploy bo'lishi uchun nima kerak?", opts: ["Ishlab turgan GitLab Runner", "Faqat FTP dastur", "Printer drayveri", "USB fleshka"], exp: "GitLab Runner pipeline dagi job larni (test, docker build, ssh/ansible deploy) bajaruvchi ishchi agentdir." },
    ru: { q: "Что непосредственно выполняет шаги сборки, тестирования и деплоя из файла '.gitlab-ci.yml'?", opts: ["GitLab Runner", "FTP-клиент", "Драйвер принтера", "USB-флешка"], exp: "GitLab Runner подхватывает задания из очереди пайплайна и запускает их на сервере или в Docker." },
    en: { q: "Which component executes the test, build, and deploy jobs defined in '.gitlab-ci.yml'?", opts: ["GitLab Runner", "FTP client", "Printer driver", "USB thumb drive"], exp: "GitLab Runner picks up CI/CD pipeline jobs and runs them via Shell or Docker executors." }
  },
  {
    fault: 'srv',
    uz: { q: "Docker Swarm yoki Kubernetes da nol-to'xtash (Zero-Downtime Deployment) deganda nima tushuniladi?", opts: ["Yangi versiya konteynerlari 'Ready' bo'lgandan keyingina eskilari o'chiriladi (Rolling Update)", "Saytni 1 soatga o'chirib yangilash", "Serverni elektrdan uzish", "Barcha bazani o'chirish"], exp: "Rolling Update + ReadinessProbe foydalanuvchiga sezdirmasdan yangi versiyaga silliq o'tishni ta'minlaydi." },
    ru: { q: "Как работает обновление без простоев (Zero-Downtime / Rolling Update) в Kubernetes?", opts: ["Старые поды гасятся только после прохождения проверок (Readiness) новыми подами", "Выключить сайт на час", "Обесточить стойку", "Удалить базу"], exp: "Rolling Update с ReadinessProbe переключает трафик только на готовые новые экземпляры." },
    en: { q: "How does Zero-Downtime Rolling Update work in Kubernetes?", opts: ["New pods pass Readiness probes before old pods are terminated", "Take the site offline for an hour", "Power off the rack", "Drop the database"], exp: "Kubernetes shifts traffic to ready new pods before draining and terminating old ones." }
  },
  {
    fault: 'srv',
    uz: { q: "Linux serverga uzoq vaqt bajariladigan skript ishga tushirildi, agar SSH aloqa uzilib qolsa jarayon to'xtab qolmasligi uchun qaysi vosita ishlatiladi?", opts: ["tmux yoki screen (yoki nohup)", "ls", "cat", "rm"], exp: "tmux / screen SSH uzilganda ham terminal sessiyasini fonda tirik saqlaydi, keyin qayta ulanib davom ettirish mumkin." },
    ru: { q: "Какая утилита не даст долгому скрипту прерваться при случайном обрыве SSH-соединения?", opts: ["tmux или screen (либо nohup)", "ls", "cat", "rm"], exp: "Терминальные мультиплексоры tmux/screen сохраняют сессию живой на сервере после разрыва SSH." },
    en: { q: "Which tool keeps a long-running CLI session alive on the server even if your SSH connection drops?", opts: ["tmux or screen (or nohup)", "ls", "cat", "rm"], exp: "tmux and screen detach persistent terminal sessions that survive SSH disconnects." }
  },
  {
    fault: 'srv',
    uz: { q: "Loglarni markazlashtirib yig'ish (Centralized Logging) tizimida Grafana bilan birga qaysi eng mashhur yengil log bazasi ishlatiladi?", opts: ["Grafana Loki (+ Promtail / Alloy)", "MS Word", "Winamp", "Notepad++"], exp: "Loki — 'Prometheus for logs' deb ataladi va Grafana da metrikalar bilan bir oynada loglarni tezkor qidirish imkonini beradi." },
    ru: { q: "Какая лёгкая система сбора логов от создателей Grafana тесно интегрируется в стек Prometheus + Grafana?", opts: ["Grafana Loki (+ Promtail / Alloy)", "MS Word", "Winamp", "Notepad++"], exp: "Loki индексирует только метки (labels) логов и идеально работает в интерфейсе Grafana." },
    en: { q: "Which lightweight centralized log aggregation system pairs natively with Grafana and Prometheus?", opts: ["Grafana Loki (+ Promtail / Alloy)", "MS Word", "Winamp", "Notepad++"], exp: "Grafana Loki indexes log labels efficiently and integrates seamlessly alongside Prometheus metrics." }
  },
  {
    fault: 'srv',
    uz: { q: "Linux da fayl tizimi hajmini disk qo'shib onlayn (serverni o'chirmasdan) kengaytirish imkonini beruvchi texnologiya?", opts: ["LVM (Logical Volume Manager)", "BIOS MBR", "FAT32", "ISO9660"], exp: "LVM Physical Volume, Volume Group va Logical Volume orqali diskni jonli rejimda kengaytirish imkonini beradi." },
    ru: { q: "Какая технология Linux позволяет расширять разделы диска на лету (онлайн) при добавлении нового накопителя?", opts: ["LVM (Logical Volume Manager)", "BIOS MBR", "FAT32", "ISO9660"], exp: "LVM объединяет физические диски в пулы и позволяет расширять разделы без простоя." },
    en: { q: "Which Linux storage layer lets you expand filesystems dynamically online when adding disks?", opts: ["LVM (Logical Volume Manager)", "BIOS MBR", "FAT32", "ISO9660"], exp: "LVM abstracts physical disks into Volume Groups and resizable Logical Volumes." }
  },
  {
    fault: 'srv',
    uz: { q: "Proxmox VE yoki VMware ESXi hipervizorida serverga biror xavfli yangilanish o'rnatishdan oldin tezkor qaytish nuqtasi nima deyiladi?", opts: ["VM Snapshot", "Defragmentation", "Format C:", "Traceroute"], exp: "Snapshot yangilanish muvaffaqiyatsiz chiqsa virtual mashinani soniyalar ichida oldingi ishchi holatiga qaytaradi." },
    ru: { q: "Как называется мгновенная точка отката виртуальной машины в Proxmox/ESXi перед рискованным обновлением?", opts: ["Snapshot (снимок ВМ)", "Дефрагментация", "Format C:", "Traceroute"], exp: "Snapshot сохраняет текущее состояние диска и памяти ВМ для быстрого отката при сбое." },
    en: { q: "What point-in-time state do you capture in Proxmox or VMware ESXi right before a risky OS upgrade?", opts: ["VM Snapshot", "Defragmentation", "Format C:", "Traceroute"], exp: "A VM Snapshot allows instant rollback if an upgrade breaks the system." }
  },
  {
    fault: 'srv',
    uz: { q: "Serverda `load average: 12.50` ko'rsatyapti, holbuki serverda bor-yo'g'i 4 ta CPU yadro bor. Bu nimadan darak beradi?", opts: ["CPU/Disk navbati 3 barobar ortiqcha yuklangan (bottleneck — tizim sekinlashgan)", "Server mutlaqo bo'sh yotibdi", "4 ta kabel ulangan", "Internet 10 Gbps ga oshgan"], exp: "Load Average CPU yadrolari sonidan (4) oshib ketsa, jarayonlar CPU yoki Disk I/O ni kutib navbatda turibdi." },
    ru: { q: "На 4-ядерном сервере показатель 'load average: 12.50'. Что это означает?", opts: ["Сильная перегрузка CPU или очереди I/O (процессы ждут выполнения)", "Сервер полностью простаивает", "Подключено 4 кабеля", "Скорость 10 Гбит/с"], exp: "Когда Load Average кратно превышает число ядер (4), задачи стоят в очереди на процессор или диск." },
    en: { q: "On a 4-vCPU Linux server, 'uptime' reports 'load average: 12.50'. What does this mean?", opts: ["Heavy CPU or I/O saturation (~3x more runnable/waiting tasks than CPU cores)", "Server is completely idle", "4 cables connected", "10 Gbps active"], exp: "Load averages substantially exceeding core count indicate severe CPU or disk I/O contention." }
  }
);
