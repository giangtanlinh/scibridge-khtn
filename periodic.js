// Grade 7, lesson 4. Local data, no requests to outside services.
// Z follows array order. Weights: CIAAW abridged 2024; [A] denotes an example
// isotope for elements without a standard atomic weight. Neutral ground-state
// shell counts include estimates for very heavy elements. Colours, rounded
// values and placement of the separated series follow KNTT 7, pp. 25–28.
(()=>{
'use strict';
const rows=[
  ["H","Hydrogen","1.0080",[1],"Hiđro,Hidro,Hydro","Trong H₂O, cứ một nguyên tử O lại có hai nguyên tử H.","Each water molecule has two H atoms and one O atom."],
  ["He","Helium","4.0026",[2],"Heli","Khí helium nhẹ hơn không khí nên có thể nâng bóng bay.","Helium is lighter than air, so it can lift a balloon."],
  ["Li","Lithium","6.94",[2,1],"Liti","Pin điện thoại tích trữ năng lượng nhờ các ion Li⁺ di chuyển giữa hai điện cực.","In a phone battery, lithium ions move between two electrodes."],
  ["Be","Beryllium","9.0122",[2,2],"Berili","Các tấm gương của kính thiên văn James Webb làm từ beryllium phủ vàng.","The James Webb telescope has gold-coated beryllium mirrors."],
  ["B","Boron","10.81",[2,3],"Bo","Thuỷ tinh chịu nhiệt trong phòng thí nghiệm thường chứa hợp chất của boron.","Heat-resistant laboratory glass often contains boron compounds."],
  ["C","Carbon","12.011",[2,4],"Cacbon","Kim cương và than chì đều do carbon tạo nên. Cách sắp xếp nguyên tử khác nhau làm chúng khác tính chất.","Diamond and graphite are both carbon. Their atoms are arranged differently."],
  ["N","Nitrogen","14.007",[2,5],"Nitơ,Nito","Cứ 100 lít không khí khô thì có khoảng 78 lít khí nitrogen.","About 78 litres of every 100 litres of dry air are nitrogen gas."],
  ["O","Oxygen","15.999",[2,6],"Oxi,Oxy","Oxygen chiếm khoảng 21% thể tích không khí khô. Cơ thể cần O₂ để hô hấp.","Oxygen makes up about 21% of dry air by volume. Our cells use O₂ in respiration."],
  ["F","Fluorine","18.998",[2,7],"Flo","Một số loại kem đánh răng chứa ion fluoride giúp bảo vệ men răng.","Fluoride ions in many toothpastes help protect tooth enamel."],
  ["Ne","Neon","20.180",[2,8],"","Khí neon phát sáng đỏ cam khi có dòng điện đi qua. Đó là màu của biển đèn neon nguyên chất.","An electric discharge makes neon glow orange-red in a sign."],
  ["Na","Sodium","22.990",[2,8,1],"Natri","Trong hạt muối ăn (NaCl), các ion Na⁺ và Cl⁻ xếp xen kẽ nhau.","In a salt crystal (NaCl), Na⁺ and Cl⁻ ions alternate in a regular pattern."],
  ["Mg","Magnesium","24.305",[2,8,2],"Magie,Magiê","Phân tử diệp lục giúp lá hấp thụ ánh sáng có một ion Mg²⁺ ở tâm.","An ion of magnesium sits at the centre of each chlorophyll molecule."],
  ["Al","Aluminium","26.982",[2,8,3],"Nhôm,Aluminum","Vỏ lon nước giải khát thường làm bằng hợp kim nhôm nhẹ và dễ tạo hình.","Drink cans are often made of a light, easy-to-shape aluminium alloy."],
  ["Si","Silicon","28.085",[2,8,4],"Silic","Tấm pin mặt trời thường dùng silicon để biến ánh sáng thành điện năng.","Many solar cells use silicon to turn light into electricity."],
  ["P","Phosphorus","30.974",[2,8,5],"Photpho,Phốt pho,Phốt-pho","Xương và răng chứa khoáng chất giàu calcium và phosphate.","Bones and teeth contain minerals rich in calcium and phosphate."],
  ["S","Sulfur","32.06",[2,8,6],"Lưu huỳnh,Sulphur","Sulfur màu vàng có thể tạo liên kết giữa các chuỗi cao su, giúp lốp xe bền hơn.","Sulfur links rubber chains together, making tyres more durable."],
  ["Cl","Chlorine","35.45",[2,8,7],"Clo","Trong muối ăn, chlorine có mặt dưới dạng ion chloride Cl⁻.","Table salt contains chlorine in the form of chloride ions, Cl⁻."],
  ["Ar","Argon","39.95",[2,8,8],"","Hai lớp kính cửa sổ có thể chứa khí argon ở giữa để hạn chế truyền nhiệt.","Argon between two window panes slows heat transfer."],
  ["K","Potassium","39.098",[2,8,8,1],"Kali","Chuối có chứa ion K⁺. Trong cơ thể, những ion này giúp cơ và dây thần kinh hoạt động.","Bananas contain potassium ions. Our muscles and nerves use these ions."],
  ["Ca","Calcium","40.078",[2,8,8,2],"Canxi","Vỏ sò và đá vôi đều chứa nhiều calcium carbonate (CaCO₃).","Seashells and limestone are both rich in calcium carbonate (CaCO₃)."],
  ["Sc","Scandium","44.956",[2,8,9,2],"Scandi","Một số khung xe đạp dùng hợp kim aluminium pha một ít scandium để tăng độ bền.","A little scandium can strengthen aluminium alloys in bicycle frames."],
  ["Ti","Titanium","47.867",[2,8,10,2],"Titan","Hợp kim titanium vừa nhẹ vừa bền nên được dùng trong máy bay.","Strong, light titanium alloys are used in aircraft."],
  ["V","Vanadium","50.942",[2,8,11,2],"Vanadi","Thêm một lượng nhỏ vanadium giúp thép dùng làm dụng cụ cứng hơn.","Small amounts of vanadium make tool steels harder."],
  ["Cr","Chromium","51.996",[2,8,13,1],"Crom","Nhờ chromium, bề mặt thép không gỉ hình thành một lớp oxide rất mỏng bảo vệ kim loại.","Chromium forms a thin protective oxide layer on stainless steel."],
  ["Mn","Manganese","54.938",[2,8,13,2],"Mangan","Pin kiềm thông dụng chứa manganese dioxide (MnO₂).","Common alkaline batteries contain manganese dioxide (MnO₂)."],
  ["Fe","Iron","55.845",[2,8,14,2],"Sắt","Nguyên tử iron trong hemoglobin giúp hồng cầu vận chuyển oxygen.","Iron in haemoglobin helps red blood cells carry oxygen."],
  ["Co","Cobalt","58.933",[2,8,15,2],"Coban","Một số hợp chất của cobalt tạo màu xanh lam đậm cho gốm sứ.","Some cobalt compounds give ceramics a deep blue colour."],
  ["Ni","Nickel","58.693",[2,8,16,2],"Niken","Nickel là một trong số ít kim loại bị nam châm hút mạnh ở nhiệt độ phòng.","Nickel is one of the few metals strongly attracted to a magnet at room temperature."],
  ["Cu","Copper","63.546",[2,8,18,1],"Đồng","Lõi dây điện thường làm bằng copper vì kim loại này dẫn điện tốt và dễ kéo sợi.","Copper conducts electricity well and can be drawn into wires."],
  ["Zn","Zinc","65.38",[2,8,18,2],"Kẽm","Lớp zinc phủ trên tôn giúp bảo vệ thép bên dưới khỏi gỉ.","A zinc coating protects the steel underneath from rust."],
  ["Ga","Gallium","69.723",[2,8,18,3],"Gali","Gallium nóng chảy ở khoảng 30 °C, gần nhiệt độ của một ngày hè.","Gallium melts at about 30 °C, close to the air temperature on a hot day."],
  ["Ge","Germanium","72.630",[2,8,18,4],"Gecmani","Một số thấu kính của camera hồng ngoại được làm từ germanium.","Some infrared cameras use lenses made of germanium."],
  ["As","Arsenic","74.922",[2,8,18,5],"Asen","Hợp chất gallium arsenide (GaAs) được dùng trong một số đèn LED.","Gallium arsenide (GaAs) is used in some LEDs."],
  ["Se","Selenium","78.971",[2,8,18,6],"Selen","Độ dẫn điện của một số dạng selenium tăng khi được chiếu sáng.","Some forms of selenium conduct electricity better in light."],
  ["Br","Bromine","79.904",[2,8,18,7],"Brom","Bromine là một chất lỏng màu nâu đỏ ở nhiệt độ phòng.","Bromine is a red-brown liquid at room temperature."],
  ["Kr","Krypton","83.798",[2,8,18,8],"","Krypton được dùng trong một số đèn chớp chụp ảnh.","Some photographic flash lamps contain krypton."],
  ["Rb","Rubidium","85.468",[2,8,18,8,1],"Rubidi","Đồng hồ nguyên tử rubidium giúp thiết bị định vị đo thời gian rất chính xác.","Rubidium atomic clocks help navigation systems keep precise time."],
  ["Sr","Strontium","87.62",[2,8,18,8,2],"Stronti","Một số muối strontium tạo màu đỏ rực cho pháo hoa.","Strontium salts give some fireworks a vivid red colour."],
  ["Y","Yttrium","88.906",[2,8,18,9,2],"Ytri","Một số chất phát ánh sáng trắng trong đèn LED chứa yttrium.","Some white LEDs use a light-emitting material that contains yttrium."],
  ["Zr","Zirconium","91.222",[2,8,18,10,2],"Zirconi","Gốm zirconia dùng trong một số mão răng là zirconium dioxide (ZrO₂).","Zirconia used in dental crowns is zirconium dioxide (ZrO₂)."],
  ["Nb","Niobium","92.906",[2,8,18,12,1],"Niobi","Hợp kim niobium và titanium được dùng làm nam châm siêu dẫn trong máy MRI.","Niobium–titanium alloys help make superconducting magnets in MRI scanners."],
  ["Mo","Molybdenum","95.95",[2,8,18,13,1],"Molipđen","Một số loại thép chịu nhiệt trong động cơ có chứa molybdenum.","Molybdenum helps some engine steels stay strong at high temperatures."],
  ["Tc","Technetium","[97]",[2,8,18,13,2],"Tecneti","Tên technetium bắt nguồn từ một từ Hy Lạp có nghĩa là “nhân tạo”.","The name technetium comes from a Greek word meaning “artificial”."],
  ["Ru","Ruthenium","101.07",[2,8,18,15,1],"Ruteni","Một lượng nhỏ ruthenium có thể làm platinum cứng hơn.","Adding a little ruthenium can make platinum harder."],
  ["Rh","Rhodium","102.91",[2,8,18,16,1],"Rodi","Lớp mạ rhodium giúp một số món trang sức sáng bóng và ít bị xỉn màu.","A rhodium coating gives jewellery a bright, tarnish-resistant surface."],
  ["Pd","Palladium","106.42",[2,8,18,18],"Palađi","Pd là ngoại lệ thú vị. Ở trạng thái cơ bản, nguyên tử chỉ có 4 lớp chứa electron dù thuộc chu kì 5.","Pd is unusual. It is in period 5 but has only four occupied shells in its ground state."],
  ["Ag","Silver","107.87",[2,8,18,18,1],"Bạc","Trong các kim loại ở nhiệt độ phòng, bạc dẫn điện tốt nhất.","Silver has the highest electrical conductivity of any metal at room temperature."],
  ["Cd","Cadmium","112.41",[2,8,18,18,2],"Cadimi","Một số pin sạc kiểu cũ dùng cặp nickel và cadmium.","Some older rechargeable batteries use nickel and cadmium."],
  ["In","Indium","114.82",[2,8,18,18,3],"Indi","Lớp dẫn điện trong suốt trên nhiều màn hình cảm ứng chứa indium và tin.","Many touchscreens have a transparent conducting layer containing indium and tin."],
  ["Sn","Tin","118.71",[2,8,18,18,4],"Thiếc","Một lớp thiếc mỏng bảo vệ thép trong nhiều loại vỏ hộp thực phẩm.","A thin layer of tin protects the steel in many food cans."],
  ["Sb","Antimony","121.76",[2,8,18,18,5],"Antimon","Kí hiệu Sb bắt nguồn từ tên Latin “stibium”.","The symbol Sb comes from the Latin name stibium."],
  ["Te","Tellurium","127.60",[2,8,18,18,6],"Telu","Hợp chất cadmium telluride (CdTe) được dùng trong một số pin mặt trời màng mỏng.","Some thin-film solar cells use cadmium telluride (CdTe)."],
  ["I","Iodine","126.90",[2,8,18,18,7],"Iốt,Iot","Muối i-ốt có thêm một lượng nhỏ hợp chất chứa iodine.","Iodised salt contains a small amount of an iodine compound."],
  ["Xe","Xenon","131.29",[2,8,18,18,8],"","Khí xenon phát ánh sáng mạnh trong một số loại đèn pha ô tô.","Xenon produces a bright light in some car headlights."],
  ["Cs","Caesium","132.91",[2,8,18,18,8,1],"Xesi,Cesium","Đơn vị giây được định nghĩa dựa trên một dao động đặc trưng của nguyên tử caesium-133.","The definition of a second uses a specific frequency of caesium-133 atoms."],
  ["Ba","Barium","137.33",[2,8,18,18,8,2],"Bari","Một số hợp chất của barium tạo ánh sáng màu lục trong pháo hoa.","Some barium compounds produce green light in fireworks."],
  ["La","Lanthanum","138.91",[2,8,18,18,9,2],"Lantan","Một số thấu kính máy ảnh dùng thuỷ tinh chứa lanthanum để bẻ cong ánh sáng mạnh hơn.","Some camera lenses use lanthanum glass to bend light more strongly."],
  ["Ce","Cerium","140.12",[2,8,18,19,9,2],"Xeri","Bột cerium dioxide được dùng để đánh bóng mặt kính.","Cerium dioxide powder is used to polish glass."],
  ["Pr","Praseodymium","140.91",[2,8,18,21,8,2],"Praseođim","Một số hợp chất praseodymium tạo màu vàng lục cho thuỷ tinh.","Some praseodymium compounds colour glass yellow-green."],
  ["Nd","Neodymium","144.24",[2,8,18,22,8,2],"Neođim","Nam châm nhỏ nhưng mạnh trong nhiều tai nghe có chứa neodymium.","Many earphones use small, strong magnets containing neodymium."],
  ["Pm","Promethium","[145]",[2,8,18,23,8,2],"Prometi","Tên promethium gợi nhắc Prometheus, nhân vật mang lửa đến cho con người trong thần thoại Hy Lạp.","Promethium is named after Prometheus, the fire-bringer in Greek mythology."],
  ["Sm","Samarium","150.36",[2,8,18,24,8,2],"Samari","Nam châm samarium–cobalt vẫn hoạt động tốt ở nhiệt độ cao.","Samarium–cobalt magnets keep working at high temperatures."],
  ["Eu","Europium","151.96",[2,8,18,25,8,2],"Europi","Một số chất phát ánh sáng đỏ trong màn hình có chứa europium.","Europium helps produce red light in some displays."],
  ["Gd","Gadolinium","157.25",[2,8,18,25,9,2],"Gadolini","Tên gadolinium được đặt theo nhà hoá học Johan Gadolin.","The name gadolinium honours the chemist Johan Gadolin."],
  ["Tb","Terbium","158.93",[2,8,18,27,8,2],"Tecbi","Một số chất phát sáng chứa terbium tạo màu xanh lục trên màn hình.","Terbium helps produce green light in some displays."],
  ["Dy","Dysprosium","162.50",[2,8,18,28,8,2],"Dysprosi","Thêm dysprosium giúp một số nam châm giữ từ tính khi nóng lên.","Dysprosium helps some magnets keep their magnetism when hot."],
  ["Ho","Holmium","164.93",[2,8,18,29,8,2],"Honmi","Holmium được đặt theo Holmia, tên Latin của thành phố Stockholm.","Holmium takes its name from Holmia, the Latin name for Stockholm."],
  ["Er","Erbium","167.26",[2,8,18,30,8,2],"Erbi","Trong cáp quang, bộ khuếch đại chứa erbium giúp tín hiệu ánh sáng đi xa hơn.","Erbium amplifiers help light signals travel farther along optical fibres."],
  ["Tm","Thulium","168.93",[2,8,18,31,8,2],"Tuli","Tên thulium bắt nguồn từ Thule, tên một vùng đất phương Bắc trong sử liệu cổ.","Thulium is named after Thule, a northern land in ancient accounts."],
  ["Yb","Ytterbium","173.05",[2,8,18,32,8,2],"Ytecbi","Tên ytterbium và tên ba nguyên tố Y, Tb, Er đều gắn với làng Ytterby ở Thuỵ Điển.","Ytterbium, yttrium, terbium and erbium are all named after Ytterby in Sweden."],
  ["Lu","Lutetium","174.97",[2,8,18,32,9,2],"Luteti","Tên lutetium bắt nguồn từ Lutetia, tên cổ của Paris.","Lutetium is named after Lutetia, an ancient name for Paris."],
  ["Hf","Hafnium","178.49",[2,8,18,32,10,2],"Hafni","Hafnium mang tên Latin của Copenhagen, nơi nguyên tố này được phát hiện.","Hafnium takes its name from the Latin name of Copenhagen, where it was discovered."],
  ["Ta","Tantalum","180.95",[2,8,18,32,11,2],"Tantan","Tụ điện nhỏ trong một số điện thoại có chứa tantalum.","Some phones contain tiny capacitors made with tantalum."],
  ["W","Tungsten","183.84",[2,8,18,32,12,2],"Vonfram,Wolfram","Dây tóc bóng đèn sợi đốt thường làm từ tungsten vì nó nóng chảy ở nhiệt độ rất cao.","Tungsten is used in light bulb filaments because of its very high melting point."],
  ["Re","Rhenium","186.21",[2,8,18,32,13,2],"Reni","Một số cánh tua-bin động cơ phản lực dùng hợp kim chứa rhenium để chịu nhiệt cao.","Some jet engine turbine blades use heat-resistant alloys containing rhenium."],
  ["Os","Osmium","190.23",[2,8,18,32,14,2],"Osmi","Một khối osmium nhỏ bằng viên xúc xắc 1 cm³ có khối lượng khoảng 22,6 g.","A 1 cm³ cube of osmium has a mass of about 22.6 g."],
  ["Ir","Iridium","192.22",[2,8,18,32,15,2],"Iridi","Đầu điện cực của một số bugi động cơ có chứa iridium để chống mài mòn.","Some spark plug tips use iridium to resist wear."],
  ["Pt","Platinum","195.08",[2,8,18,32,17,1],"Bạch kim,Platin","Platinum giúp tăng tốc một số phản ứng trong bộ xử lí khí thải ô tô.","Platinum speeds up reactions in some car catalytic converters."],
  ["Au","Gold","196.97",[2,8,18,32,18,1],"Vàng","Vàng có thể dát thành những lá rất mỏng. Kí hiệu Au bắt nguồn từ tên Latin aurum.","Gold can be beaten into very thin leaf. Its symbol comes from the Latin aurum."],
  ["Hg","Mercury","200.59",[2,8,18,32,18,2],"Thuỷ ngân,Thủy ngân","Mercury là kim loại ở thể lỏng tại nhiệt độ phòng. Kí hiệu Hg gợi tên cổ hydrargyrum.","Mercury is a liquid metal at room temperature. Hg comes from hydrargyrum."],
  ["Tl","Thallium","204.38",[2,8,18,32,18,3],"Tali","Tên thallium bắt nguồn từ màu xanh lục của một vạch trong quang phổ của nó.","A green line in its spectrum inspired the name thallium."],
  ["Pb","Lead","207.2",[2,8,18,32,18,4],"Chì","Kí hiệu Pb bắt nguồn từ plumbum, tên Latin của chì.","The chemical symbol Pb comes from the Latin word plumbum."],
  ["Bi","Bismuth","208.98",[2,8,18,32,18,5],"Bitmut","Tinh thể bismuth có thể óng nhiều màu nhờ một màng oxide mỏng trên bề mặt.","A thin oxide layer can give bismuth crystals rainbow colours."],
  ["Po","Polonium","[209]",[2,8,18,32,18,6],"Poloni","Marie và Pierre Curie đặt tên polonium theo Ba Lan, quê hương của Marie.","Marie and Pierre Curie named polonium after Poland, Marie’s homeland."],
  ["At","Astatine","[210]",[2,8,18,32,18,7],"Astatin","Tên astatine bắt nguồn từ một từ Hy Lạp có nghĩa là “không bền”.","Astatine takes its name from a Greek word meaning “unstable”."],
  ["Rn","Radon","[222]",[2,8,18,32,18,8],"","Radon là một khí hiếm có tính phóng xạ, có thể thoát ra từ đất đá.","Radon is a radioactive noble gas that can escape from rocks and soil."],
  ["Fr","Francium","[223]",[2,8,18,32,18,8,1],"Franxi","Francium được đặt theo tên nước Pháp, nơi Marguerite Perey phát hiện ra nó.","Marguerite Perey discovered francium in France, the country it is named after."],
  ["Ra","Radium","[226]",[2,8,18,32,18,8,2],"Radi","Tên radium bắt nguồn từ từ Latin radius, nghĩa là “tia”.","The name radium comes from the Latin word radius, meaning “ray”."],
  ["Ac","Actinium","[227]",[2,8,18,32,18,9,2],"Actini","Actinium đứng đầu dãy 15 nguyên tố từ Ac đến Lr, thuộc chu kì 7.","Actinium starts the series of 15 elements from Ac to Lr in period 7."],
  ["Th","Thorium","232.04",[2,8,18,32,18,10,2],"Thori","Thorium được đặt tên theo Thor, vị thần sấm trong thần thoại Bắc Âu.","Thorium is named after Thor, the Norse god of thunder."],
  ["Pa","Protactinium","231.04",[2,8,18,32,20,9,2],"Protactini","Tên protactinium gợi việc một số đồng vị của nó phân rã thành actinium.","The name protactinium reflects that some of its isotopes decay into actinium."],
  ["U","Uranium","238.03",[2,8,18,32,21,9,2],"Urani","Uranium mang tên sao Thiên Vương, tiếng Anh là Uranus.","Uranium is named after the planet Uranus."],
  ["Np","Neptunium","[237]",[2,8,18,32,22,9,2],"Neptuni","Sau uranium là neptunium, giống như sao Hải Vương nằm xa Mặt Trời hơn sao Thiên Vương.","Neptunium follows uranium in the table, just as Neptune follows Uranus from the Sun."],
  ["Pu","Plutonium","[244]",[2,8,18,32,24,8,2],"Plutoni","Tên plutonium gắn với hành tinh lùn Pluto, còn gọi là sao Diêm Vương.","Plutonium is named after the dwarf planet Pluto."],
  ["Am","Americium","[243]",[2,8,18,32,25,8,2],"Americi","Americium được đặt tên theo châu Mỹ. Ô ngay phía trên trong dãy tách riêng là europium.","Americium is named after the Americas. Europium sits above it in the detached rows."],
  ["Cm","Curium","[247]",[2,8,18,32,25,9,2],"Curi","Curium mang tên hai nhà khoa học Marie và Pierre Curie.","Curium honours the scientists Marie and Pierre Curie."],
  ["Bk","Berkelium","[247]",[2,8,18,32,27,8,2],"Berkeli","Berkelium được đặt tên theo thành phố Berkeley ở California, Hoa Kỳ.","Berkelium is named after Berkeley, a city in California, USA."],
  ["Cf","Californium","[251]",[2,8,18,32,28,8,2],"Californi","Tên californium gắn với bang California và Đại học California.","Californium is named after California and the University of California."],
  ["Es","Einsteinium","[252]",[2,8,18,32,29,8,2],"Einsteini","Einsteinium được đặt theo tên nhà vật lí Albert Einstein.","Einsteinium honours the physicist Albert Einstein."],
  ["Fm","Fermium","[257]",[2,8,18,32,30,8,2],"Fermi","Kí hiệu Fm gợi tên nhà vật lí Enrico Fermi.","The symbol Fm recalls the physicist Enrico Fermi."],
  ["Md","Mendelevium","[258]",[2,8,18,32,31,8,2],"Mendelevi","Mendelevium vinh danh Dmitri Mendeleev, người xây dựng một trong những bảng tuần hoàn đầu tiên.","Mendelevium honours Dmitri Mendeleev, who developed an early periodic table."],
  ["No","Nobelium","[259]",[2,8,18,32,32,8,2],"Nobeli","Nobelium mang tên Alfred Nobel, người sáng lập giải Nobel.","Nobelium is named after Alfred Nobel, founder of the Nobel Prizes."],
  ["Lr","Lawrencium","[262]",[2,8,18,32,32,8,3],"Lawrenci","Lawrencium đứng cuối dãy actinide và được đặt tên theo Ernest Lawrence.","Lawrencium ends the actinide series and honours Ernest Lawrence."],
  ["Rf","Rutherfordium","[267]",[2,8,18,32,32,10,2],"Rutherfordi","Rutherfordium mang tên Ernest Rutherford, người đề xuất mô hình nguyên tử có hạt nhân.","Rutherfordium honours Ernest Rutherford, who proposed the nuclear model of the atom."],
  ["Db","Dubnium","[268]",[2,8,18,32,32,11,2],"Dubni","Tên dubnium gắn với thành phố Dubna ở Nga.","Dubnium is named after the Russian city of Dubna."],
  ["Sg","Seaborgium","[269]",[2,8,18,32,32,12,2],"Seaborgi","Tên seaborgium vinh danh nhà hoá học Glenn Seaborg.","Seaborgium is named after the chemist Glenn Seaborg."],
  ["Bh","Bohrium","[270]",[2,8,18,32,32,13,2],"Bohri","Bohrium vinh danh Niels Bohr, người đề xuất mô hình nguyên tử Bohr.","Bohrium honours Niels Bohr, who proposed the Bohr model of the atom."],
  ["Hs","Hassium","[269]",[2,8,18,32,32,14,2],"Hassi","Hassium được đặt theo tên Latin của bang Hessen ở Đức.","Hassium takes its name from the Latin name of the German state of Hesse."],
  ["Mt","Meitnerium","[278]",[2,8,18,32,32,15,2],"Meitneri","Meitnerium mang tên nhà vật lí Lise Meitner.","Meitnerium honours the physicist Lise Meitner."],
  ["Ds","Darmstadtium","[281]",[2,8,18,32,32,16,2],"Darmstadti","Tên darmstadtium gắn với Darmstadt, thành phố ở Đức nơi nguyên tố này được tạo ra.","Darmstadtium is named after Darmstadt, the German city where it was created."],
  ["Rg","Roentgenium","[282]",[2,8,18,32,32,17,2],"Roentgeni","Roentgenium vinh danh Wilhelm Röntgen, người phát hiện ra tia X.","Roentgenium honours Wilhelm Röntgen, who discovered X-rays."],
  ["Cn","Copernicium","[285]",[2,8,18,32,32,18,2],"Copernici","Copernicium mang tên nhà thiên văn học Nicolaus Copernicus.","Copernicium is named after the astronomer Nicolaus Copernicus."],
  ["Nh","Nihonium","[286]",[2,8,18,32,32,18,3],"Nihoni","Tên nihonium bắt nguồn từ Nihon, một cách gọi Nhật Bản trong tiếng Nhật.","Nihonium takes its name from Nihon, a Japanese name for Japan."],
  ["Fl","Flerovium","[289]",[2,8,18,32,32,18,4],"Flerovi","Flerovium mang tên Phòng thí nghiệm Phản ứng hạt nhân Flerov tại Dubna.","Flerovium is named after the Flerov Laboratory of Nuclear Reactions in Dubna."],
  ["Mc","Moscovium","[290]",[2,8,18,32,32,18,5],"Moscovi","Tên moscovium được đặt theo vùng Moskva ở Nga.","Moscovium is named after the Moscow region of Russia."],
  ["Lv","Livermorium","[293]",[2,8,18,32,32,18,6],"Livermori","Tên livermorium vinh danh Phòng thí nghiệm Quốc gia Lawrence Livermore ở Hoa Kỳ.","Livermorium honours the Lawrence Livermore National Laboratory in the USA."],
  ["Ts","Tennessine","[294]",[2,8,18,32,32,18,7],"Tennessin","Tennessine mang tên bang Tennessee ở Hoa Kỳ. Đây là nguyên tố cuối nhóm VIIA trong bảng.","Tennessine is named after Tennessee in the USA. It is at the bottom of group 17."],
  ["Og","Oganesson","[294]",[2,8,18,32,32,18,8],"Oganesson","Ô 118 khép lại chu kì 7. Tên oganesson vinh danh nhà vật lí Yuri Oganessian.","Element 118 completes period 7. Its name honours the physicist Yuri Oganessian."]
];
const ab='- IA IIA IIIB IVB VB VIB VIIB VIIIB VIIIB VIIIB IB IIB IIIA IVA VA VIA VIIA VIIIA'.split(' ');
const kinds=[['Kim loại','Metal'],['Phi kim','Non-metal'],['Khí hiếm','Noble gas']];
const plural=[['Kim loại','Metals'],['Phi kim','Non-metals'],['Khí hiếm','Noble gases']];
const symbolOf=(i)=>'KLMNOPQ'[i];
const nonmetals=new Set([1,5,6,7,8,9,14,15,16,17,33,34,35,52,53,85]);
const table=rows.map(([sym,name,weight,shells,aliases,vi,en],i)=>{
 const z=i+1, period=1+[2,10,18,36,54,86].filter(end=>z>end).length;
 const pos=z-[0,0,2,10,18,36,54,86][period];
 const series=period>=6 && pos>=3 && pos<=17;
 const group=series?0:period===1&&z===2?18:period<=3&&pos>2?pos+10:period>=6&&pos>17?pos-14:pos;
 const col=series?pos+1:group, row=series?period+3:period;
 const kind=group===18?2:nonmetals.has(z)?1:0;
 const mass=weight.startsWith('[')?weight:z===17?'35.5':String(Math.round(+weight));
 const alt=aliases?aliases.split(','):[];
 return {z,sym,name,weight,mass,shells,kind,period,group,row,col,series,alt,fact:[vi,en],
  keys:[sym,name,...alt].map(v=>fold(v).replaceAll(' ',''))};
});
const get=z=>table[z-1]||table[10], span=(a,b)=>Array.from({length:b-a+1},(_,j)=>j+a);
const seriesName=p=>p===6?'Lanthanide':'Actinide';
const groupName=a=>a.series?seriesName(a.period):a.group+' ('+ab[a.group]+')';
const position=a=>T('Chu kì ','Period ')+a.period+' · '+(a.series?'':T('Nhóm ','Group '))+groupName(a);
const decimal=s=>lang?s:s.replace('.',',');
const roundMass=a=>decimal(a.mass)+(a.mass[0]==='['?'':' amu');
const neutral=a=>a.z+' p⁺ · '+a.z+' e⁻';
const orbital=a=>a.shells.join(' · ');
const getKind=a=>txt(kinds[a.kind]);
const fName=a=>a.series?seriesName(a.period):a.z===1?getKind(a):a.group===1?T('Kim loại kiềm','Alkali metal'):a.group===2?T('Kim loại kiềm thổ','Alkaline earth metal'):a.group===17?'Halogen':getKind(a);
function searchFor(v){
 const q=fold(v).replaceAll(' ','');
 if(!q)return [];
 if(/^\d+$/.test(q))return table.filter(a=>a.z===Number(q));
 return table.map(a=>[a,Math.min(...a.keys.map(k=>k===q?0:k.startsWith(q)?1:k.includes(q)?2:3))]).filter(x=>x[1]<3).sort((x,y)=>x[1]-y[1]||x[0].z-y[0].z).map(x=>x[0]);
}
function explain(a){
 const {sym:s,z,period:p,group:g,shells:l}=a,n=l.at(-1);
 if(z===46)return ['Pd thuộc chu kì 5, nhóm 10 (VIIIB). Nguyên tử trung hoà có 46 proton và 46 electron.','Pd is in period 5, group 10 (VIIIB). A neutral atom has 46 protons and 46 electrons.'];
 const intro=[s+' có '+z+' proton và '+z+' electron khi trung hoà.', 'A neutral '+s+' atom has '+z+' proton'+(z===1?'':'s')+' and '+z+' electron'+(z===1?'':'s')+'.'];
 let more;
 if(a.series)more=['Dãy '+seriesName(p).toLowerCase()+' được đưa xuống dưới để bảng gọn hơn. '+s+' vẫn nằm trong chu kì '+p+'.','The '+seriesName(p).toLowerCase()+' series is drawn below to keep the table compact. '+s+' still belongs to period '+p+'.'];
 else if(z===1)more=['H có 1 electron như số thứ tự nhóm IA, nhưng H là phi kim. Hãy chọn Li để so sánh.','H has one electron and sits in group 1, but it is a non-metal. Compare it with Li.'];
 else if(z===2)more=['Lớp đầu tiên đã đầy với 2 electron. Vì vậy He nằm cùng nhóm khí hiếm với Ne và Ar.','Its first shell is full with just two electrons. He belongs to the noble gases with Ne and Ar.'];
 else if(z>=104)more=['Với nguyên tố siêu nặng, mô hình sử dụng phân bố electron dự đoán. Hãy dùng số hiệu để tìm vị trí của nguyên tố này.','For this superheavy element the electron distribution is predicted. Use the atomic number to locate it.'];
 else if(g<=2||g>=13)more=[p+' lớp electron cho biết nguyên tố thuộc chu kì '+p+'. Lớp ngoài cùng có '+n+' electron, ứng với nhóm '+ab[g]+'.','Its '+p+' occupied shells place it in period '+p+'. Its '+n+' outer electron'+(n>1?'s match':' matches')+' group '+ab[g]+'.'];
 else more=['Đây là nguyên tố nhóm B. Hãy dò cột '+g+' từ trên xuống và hàng '+p+' từ trái sang phải. Quy tắc đếm electron ngoài cùng của nhóm A không áp dụng cho nhóm B.','Look down column '+g+' and across period '+p+'. The rule relating outer electrons to A-group numbers does not apply to B groups.'];
 return intro.map((v,i)=>v+' '+more[i]);
}
// Compact SVG shared by the lesson slide, gallery and measurement questions.
function compute(z){
 const a=get(z),palette=['#a7dbfa','#ffb9cd','#ffdc87'];
 const words=(x,y,v,r,b=700)=>'<text x="'+x+'" y="'+y+'" font-size="'+r+'" font-weight="'+b+'" text-anchor="middle" fill="#103659">'+v+'</text>';
 const grid=table.map(t=>{
  const x=16+(t.col-1)*31.7,y=20+(t.row-1)*30-(t.series?12:0),on=t===a;
  return '<rect x="'+x+'" y="'+y+'" width="29" height="27" rx="4" fill="'+(on?'#145ce4':palette[t.kind])+'" '+(on?'stroke="#133067" stroke-width="2"':'')+'/>'+ '<text x="'+(x+14.5)+'" y="'+(y+18.5)+'" fill="'+(on?'white':'#10324c')+'" text-anchor="middle" font-size="14" font-weight="700">'+t.sym+'</text>';
 }).join('');
 return {svg:grid+words(234,46,a.sym+' · '+a.name,24)+words(234,70,'Z = '+a.z+'  ·  '+roundMass(a),17)+words(234,94,position(a),16,580)+words(62,277,'57–71',14)+words(62,306,'89–103',14),read:[[['Tên','Name'],a.name],[['Chu kì','Period'],String(a.period)],[['Nhóm','Group'],groupName(a)]],explain:explain(a)};
}
labSet('7-4',['Bảng tuần hoàn các nguyên tố hoá học','Periodic table of the elements'],
 ['Chọn một ô để khám phá nguyên tử. Chọn đầu cột hoặc đầu hàng để tô sáng một nhóm hoặc một chu kì.','Pick an element to explore its atom. Select a column or row heading to highlight a group or period.'],
 [[['Số hiệu nguyên tử','Atomic number'],1,118,1,11,'']],compute);
const lab=labs['7-4'];
const drawIcon=(shape,size=18)=>'<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" class="icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shape+'</svg>';
const pic={
 orbit:drawIcon('<ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(38 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-38 12 12)"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>'),
 compare:drawIcon('<rect x="2" y="4" width="8" height="16" rx="2"/><rect x="14" y="4" width="8" height="16" rx="2"/><path d="M5 8h2m10 0h2"/>'),
 dice:drawIcon('<rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3.3" d="M8 8h.01M12 12h.01M16 16h.01M16 8h.01M8 16h.01"/>'),
 target:drawIcon('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
 pause:drawIcon('<path stroke-width="3.3" d="M8 5v14m8-14v14"/>'),play:drawIcon('<path d="M6 4l13 8-13 8z" fill="currentColor"/>'),
 lens:drawIcon('<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>'),
 reload:drawIcon('<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/>'),
 cup:drawIcon('<path d="M6 3h12v6a6 6 0 1 1-12 0ZM6 5H2v1q0 6 5 6m11-7h4v1q0 6-5 6m-5 3v5m-4 1h8"/>',23)
};
const btn=(op,body,cl='',more='')=>'<button type="button" data-pt="'+op+'" class="'+cl+'" '+more+'>'+body+'</button>';
const named=s=>'aria-label="'+esc(s)+'" title="'+esc(s)+'"';
const on=v=>'aria-pressed="'+!!v+'"';
const catTag=a=>'<span class="pt-tag c'+a.kind+'">'+getKind(a)+'</span>';
const text2=(p,more='')=>'<div class="pt-two '+more+'">'+dual(p)+'</div>';
const tile=a=>'<div class="pt-tile c'+a.kind+'"><small>'+a.z+'</small><b>'+a.sym+'</b><span>'+decimal(a.mass)+'</span></div>';
const audioBtn=a=>readBtn(a.name,1);
const alias=a=>a.alt[0]&&fold(a.alt[0])!==fold(a.name)&&a.alt[0]!=='Aluminum'&&a.alt[0]!=='Cesium'?a.alt[0]:'';
function spotlight(a){
 return '<div class="pt-glance c'+a.kind+'">'+tile(a)+'<div class="pt-story"><div class="pt-name"><b>'+a.name+'</b>'+audioBtn(a)+'</div><div class="pt-alias">'+(alias(a)?alias(a)+' · ':'')+fName(a)+'</div><div class="pt-fact">'+txt(a.fact)+'</div></div></div>';
}
let sequence=0;
// Animated shell diagram. Dots give electron counts, not physical orbits.
function atom(a){
 const id='at'+(++sequence),N=a.shells.length;
 const stop=(color,at)=>'<stop offset="'+at+'" stop-color="'+color+'"/>';
 const gradient=(what,light,mid,base)=>'<radialGradient id="'+id+what+'" cx=".33" cy=".24" r=".81">'+stop(light,0)+stop(mid,.46)+stop(base,1)+'</radialGradient>';
 let body='<defs>'+gradient('core','#ffb48f','#f55b72','#a61a58')+gradient('inner','#fff','#8af9ff','#28b3ec')+gradient('outer','#fffde9','#ffdb66','#ff962d')+'</defs>';
 body+=a.shells.map((n,i)=>{
  const r= N===1?84: (N<5?48:37)+(111-(N<5?48:37))*i/(N-1), outer=i===N-1,rr=Math.min(6.6,Math.max(3.3,Math.min(17/N+2.2,2.2*r/n)));
  const dots=span(0,n-1).map(j=>{
   const q=(2*Math.PI*j/n)+(i*.86)-1.22;
   return '<circle cx="'+(126+r*Math.cos(q)).toFixed(3)+'" cy="'+(126+r*Math.sin(q)).toFixed(3)+'" r="'+rr.toFixed(1)+'" fill="url(#'+id+(outer?'outer':'inner')+')" stroke="'+(outer?'#ffefae':'#c0faff')+'" stroke-width=".55"/>';
  }).join('');
  return '<g class="pt-ring '+(outer?'pt-outer':'')+'" data-ring="'+i+'"><circle cx="126" cy="126" r="'+r+'" class="pt-track"/><circle cx="126" cy="126" r="'+r+'" class="pt-hit"/><g class="pt-revolve" style="--spin:'+(10+i*4)+'s;animation-direction:'+(i%2?'reverse':'normal')+'">'+dots+'</g></g>';
 }).join('');
 return '<svg viewBox="0 0 252 252" class="pt-atom" role="img" aria-label="'+esc(a.name+' · '+T('Electron theo lớp ','Electrons per shell ')+orbital(a))+'">'+body+'<circle cx="126" cy="126" r="25" fill="url(#'+id+'core)" class="pt-nucleus"/><text x="126" y="131.7" text-anchor="middle" font-size="'+(a.z<100?17:15)+'" font-weight="760" fill="white">+'+a.z+'</text></svg>';
}
function lamp(a){
 return '<div class="pt-model" data-model="'+a.z+'">'+atom(a)+'</div>';
}
function layerKeys(a){
 return '<div class="pt-layers">'+a.shells.map((n,i)=>btn('layer:'+i,'<span>'+symbolOf(i)+'</span> '+n,'',named(T('Lớp ','Shell ')+symbolOf(i)+' · '+n+' e⁻')+' '+on(false))).join('')+'</div>';
}
const caution=a=>a.z>=104?T('Phân bố electron dự đoán','Predicted electron distribution'):a.z===46?T('Pd có 4 lớp chứa electron ở trạng thái cơ bản.','Pd has four occupied shells in its ground state.'):'';
const measure=a=>a.weight[0]==='['?T('Số khối đồng vị minh hoạ','Example isotope mass number'):T('Khối lượng nguyên tử','Atomic mass');
const fullMass=a=>decimal(a.weight)+(a.weight[0]==='['?'':' amu');
const info=(a)=>'<div class="pt-info"><div><span>'+measure(a)+'</span><b>'+fullMass(a)+'</b></div><div><span>'+T('Số proton','Protons')+'</span><b>'+a.z+'</b></div><div><span>'+T('Số electron','Electrons')+'</span><b>'+a.z+'</b></div></div>';
const atomTitle=a=>'<div class="pt-title"><b>'+a.sym+' · '+a.name+'</b>'+audioBtn(a)+'</div>';
const pause=s=>btn('motion',s.paused?pic.play:pic.pause,'pt-light',named(s.paused?T('Chạy mô hình','Play model'):T('Tạm dừng chuyển động','Pause motion')));
function modelPanel(s,a){
 return '<div class="pt-modelbox"><div class="pt-modeltop">'+atomTitle(a)+'<div>'+pause(s)+btn('zoom',pic.lens,'pt-light',named(T('Phóng to nguyên tử','Enlarge atom')))+'</div></div>'+lamp(a)+'<div class="pt-shell-label">'+T('Electron theo lớp','Electrons per shell')+'</div>'+layerKeys(a)+'</div>';
}
function explorer(s,a){
 return modelPanel(s,a)+
 '<div class="pt-detail"><div class="pt-pos">'+btn('period:'+a.period,T('Chu kì','Period')+' <b>'+a.period+'</b>','',on(false))+btn((a.series?'series:'+a.period:'group:'+a.group), (a.series?'':T('Nhóm ','Group '))+'<b>'+groupName(a)+'</b>','',on(false))+'</div>'+
 '<div class="pt-brief">'+catTag(a)+' <span>'+neutral(a)+'</span></div>'+
 '<div class="pt-mass"><span>'+measure(a)+'</span> <b>'+fullMass(a)+'</b></div>'+
 '<div class="pt-lesson" data-lesson-note></div><div class="pt-mobilefact">'+txt(a.fact)+'</div></div>';
}
function notes(a){
 return caution(a)||T('Lớp ngoài cùng có '+a.shells.at(-1)+' electron. Chọn một lớp để đếm thử.','The outer shell holds '+a.shells.at(-1)+' electron'+(a.shells.at(-1)>1?'s':'')+'. Pick a shell and count.');
}
function diff(a,b){
 if(a.z===b.z)return ['Chọn một nguyên tố khác trên bảng để so sánh với '+a.sym+'.','Pick another element in the table to compare it with '+a.sym+'.'];

 if(a.group&&a.group===b.group){
  const tag=groupName(a);
  if(a.z===2||b.z===2)return ['Cả hai cùng nhóm VIIIA. Lớp ngoài cùng của He đầy với 2 electron, của nguyên tố còn lại đầy với 8.','Both belong to group 18. He has a full shell of 2 electrons, the other element a full outer shell of 8.'];
  if(a.z===1||b.z===1)return ['Cùng thuộc nhóm IA và có 1 electron ngoài cùng. H là phi kim, nguyên tố còn lại là kim loại kiềm.','Both are in group 1 with one outer electron. H is a non-metal and the other is an alkali metal.'];
  if(a.group===1||a.group===2||a.group>12)return ['Cả hai thuộc nhóm '+tag+' và đều có '+a.shells.at(-1)+' electron ở lớp ngoài cùng.','Both are in group '+tag+' and have the same outer electron count ('+a.shells.at(-1)+').'];
  return ['Hai nguyên tố cùng cột '+tag+' nhưng ở hai chu kì khác nhau.','They share column '+tag+' but belong to different periods.'];
 }
 if(a.period===b.period){
  if([a.z,b.z].includes(46))return get(46).fact;
  return [a.sym+' và '+b.sym+' cùng chu kì '+a.period+'. Mỗi nguyên tử có '+a.period+' lớp electron. Nguyên tố có số hiệu lớn hơn nằm sau trong chu kì.',a.sym+' and '+b.sym+' are both in period '+a.period+'. Each has '+a.period+' occupied shell'+(a.period>1?'s':'')+'. The higher atomic number comes later in the period.'];
 }
 const [hi,lo]=a.z>b.z?[a,b]:[b,a];
 return [hi.sym+' có nhiều hơn '+lo.sym+' '+(hi.z-lo.z)+' proton. Hai nguyên tố ở các chu kì khác nhau.',hi.sym+' has '+(hi.z-lo.z)+' more proton'+(hi.z-lo.z!==1?'s':'')+' than '+lo.sym+'. They are in different periods.'];
}
const compareRow=(label,left,right)=>'<div class="pt-duorow"><span>'+label+'</span><b>'+left+'</b><b>'+right+'</b></div>';
function compare(s,a){
 const b=get(s.pin), waiting=!s.pair;
 return '<div class="pt-compare"><div class="pt-split-h"><b>'+T('So sánh nguyên tử','Compare atoms')+'</b>'+pause(s)+'</div><div class="pt-twins">'+[b,waiting?null:a].map(t=>t?'<div>'+lamp(t)+'<b>'+t.sym+' · '+t.name+'</b></div>':'<div class="pt-empty"><b>?</b><span>'+T('Chọn ô thứ hai','Pick a second tile')+'</span></div>').join('')+'</div></div><div class="pt-match">'+
 [[T('Số hiệu Z','Atomic no.'),v=>v.z],[T('Chu kì','Period'),v=>v.period],[T('Nhóm / Dãy','Group / Series'),groupName],[T('Lớp e⁻','Shells'),v=>v.shells.join(' · ')],[T('Phân loại','Type'),getKind],[T('Số dưới ô','Bottom value'),roundMass]].map(([k,f])=>compareRow(k,f(b),waiting?'?':f(a))).join('')+
 '<div class="pt-lesson">'+txt(diff(b,waiting?b:a))+'</div>'+
 btn('pin',T('Chọn lại cặp','New pair'),'pt-plain')+'</div>';
}
// Five actions on the actual table. Hints and repeated guesses remain ungraded.
function makeRound(){
 const used=new Set();
 function pick(list){const v=shuffle(list.filter(z=>!used.has(z)))[0]; used.add(v);return v}
 const tasks=[
  {type:0,z:pick([3,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])},
  {type:1,z:pick([3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,35,36])},
  {type:2,z:pick([3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20])},
  {type:3,z:pick([1,2,6,8,11,13,14,17,20,26,29,30,47,79,80])},
  {type:4,z:pick([2,10,18,36,54,86,118])}
 ];
 return {tasks,index:0,points:0,usedHint:false,last:0,solved:false,done:false};
}
function question(task){
 const a=get(task.z);
 return [
 ['Tìm ô nguyên tố có '+a.z+' proton trong hạt nhân.','Which element has '+a.z+' protons in its nucleus?'],
 ['Chọn nguyên tố ở chu kì '+a.period+', nhóm '+groupName(a)+'.','Find the element in period '+a.period+', group '+groupName(a)+'.'],
 ['Nguyên tử trung hoà có phân bố electron '+orbital(a)+'. Đó là nguyên tố nào?','Which neutral atom has this electron arrangement? '+orbital(a)+'.'],
 ['Tìm kí hiệu hoá học của '+a.name+'.','Find the symbol for '+a.name+'.'],
 ['Chọn khí hiếm thuộc chu kì '+a.period+'.','Find the noble gas in period '+a.period+'.']
 ][task.type];
}
function riddleHint(task){
 const a=get(task.z);
 return [
 ['Số proton bằng số hiệu Z ghi phía trên kí hiệu.','The number of protons is the number above the symbol.'],
 ['Tìm hàng '+a.period+' rồi dò tới cột '+a.group+'.','Look across row '+a.period+' to column '+a.group+'.'],
 ['Cộng số electron của tất cả các lớp để tìm Z.','Add up the electrons in all shells to find Z.'],
 ['Số hiệu nguyên tử là '+a.z+'.','Its atomic number is '+a.z+'.'],
 ['Khí hiếm thuộc nhóm VIIIA ở cột cuối cùng.','Noble gases are in the last column, group 18.']
 ][task.type];
}
function challenge(s){
 const q=s.round,a=get(q.tasks[q.index].z),last=get(q.last), key=q.tasks[q.index];
 const explainGood=[['Số hiệu Z = '+a.z+' cũng là số proton.','The atomic number '+a.z+' also counts the protons.'],[position(a)+'.',position(a)+'.'],['Z = '+a.shells.join(' + ')+' = '+a.z+'.','Z = '+a.shells.join(' + ')+' = '+a.z+'.'],a.fact,[a.sym+' thuộc nhóm VIIIA và chu kì '+a.period+'.',a.sym+' is in group 18 and period '+a.period+'.']][key.type];
 if(q.done)return '<div class="pt-win">'+pic.cup+'<b>'+q.points+'/5</b><h3>'+T('Hoàn thành thử thách!','Challenge complete!')+'</h3>'+text2(['Em tìm đúng '+q.points+' ô ngay lần đầu mà không cần gợi ý.','You found '+q.points+' elements on the first try without a hint.'])+btn('new',T('Chơi lại','Play again'),'primary')+btn('mode:0',T('Khám phá bảng','Explore the table'),'pt-plain')+'</div>';
 return '<div class="pt-quest"><div class="pt-split-h">'+pic.target+T('Câu ','Task ')+(q.index+1)+'/5 <strong>'+ico('star',18)+q.points+'</strong></div>'+
 text2(question(key),'pt-ask')+
 '<div class="pt-response" role="status">'+(q.solved?'<b>'+(q.revealed?T('Đáp án · ','Answer · '):T('Chính xác! ','Correct! '))+a.sym+' · '+a.name+'</b>'+text2(explainGood):((q.last?'<span>'+T('Thử lại. ','Try again. ')+last.sym+' · Z = '+last.z+' · '+position(last)+'</span>':'')+(q.usedHint?text2(riddleHint(key)):'')||T('Bấm vào ô em chọn trên bảng.','Select your answer on the table.')))+'</div>'+
 (q.solved?btn('next',q.index===4?T('Xem kết quả','Results'):T('Câu tiếp theo','Next question'),'primary'):btn('hint',ico('bulb',17)+T('Gợi ý','Hint'),'pt-plain',q.usedHint?'disabled':'')+btn('reveal',T('Xem đáp án','Reveal'),'pt-text'))+'</div>';
}
function tryTile(q,z,reveal=false){
 if(q.done||q.solved)return;
 if(reveal){q.usedHint=true;q.revealed=true}
 q.solved=z===q.tasks[q.index].z;
 if(q.solved&&!q.last&&!q.usedHint)q.points++;
 q.last=z;
}
const locationStyle=(c,r)=>'style="grid-column:'+(c+1)+';grid-row:'+(r+1)+'"';
const helpName=a=>a.z+' · '+a.sym+' · '+a.name+' · '+position(a)+' · '+getKind(a);
function cell(a){
 return btn('z:'+a.z,'<small>'+a.z+'</small><b>'+a.sym+'</b><span>'+decimal(a.mass)+'</span>','pt-cell c'+a.kind,locationStyle(a.col,a.row)+' aria-label="'+esc(helpName(a))+'" data-z="'+a.z+'" tabindex="-1"');
}
function board(){
 const cols=span(1,18).map(g=>btn('group:'+g,g+'<small>'+ab[g]+'</small>','pt-axis pt-col',named(T('Nhóm ','Group ')+g+' · '+ab[g])+' '+locationStyle(g,0))).join('');
 const periods=span(1,7).map(p=>btn('period:'+p,p,'pt-axis pt-period',named(T('Chu kì ','Period ')+p)+' '+locationStyle(0,p))).join('');
 const series=[6,7].map(p=>{
  const l=p===6?'57–71':'89–103';
  return btn('series:'+p,'<span>'+l+'</span><b>'+(p===6?'La':'Ac')+'…</b>','pt-offset',named(seriesName(p)+' · '+l)+' '+locationStyle(3,p))+
   btn('series:'+p,'<i>'+p+'</i><span>'+seriesName(p)+'</span>','pt-ser',named(T('Chu kì ','Period ')+p+' · '+seriesName(p))+' style="grid-column:1 / 5;grid-row:'+(p+4)+'"');
 }).join('');
 return '<div class="pt-grid"><div class="pt-axisinfo" title="'+T('Chu kì','Period')+'">'+T('CK','P')+'</div>'+cols+periods+series+
  '<div class="pt-feature"></div>'+table.map(cell).join('')+'</div>';
}
function rankMatch(a,f,v){
 return !f||f==='period'&&a.period===v||f==='group'&&a.group===v||f==='kind'&&a.kind===v||f==='series'&&a.series&&a.period===v;
}
function log(vs){
 const a=get(vs[0]);
 return '<td><b>'+a.sym+' · '+a.name+'</b> · Z = '+a.z+'<div>'+getKind(a)+'</div></td><td>'+position(a)+'<div>'+T('Electron theo lớp','Electrons per shell')+' · <b>'+orbital(a)+'</b></div>'+measure(a)+' · '+fullMass(a)+'</td>';
}
function initial(){return {mode:0,filter:'',value:0,layer:-1,pin:11,pair:false,paused:typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches,large:false}}
function controls(){
 return '<div class="pt-toolbar"><div class="pt-modes" role="group" aria-label="'+T('Chế độ','Mode')+'">'+
  [pic.orbit+T('Khám phá','Explore'),pic.compare+T('So sánh','Compare'),pic.target+T('Thử thách','Challenge')].map((name,i)=>btn('mode:'+i,name)).join('')+'</div>'+
 '<div class="pt-tools"><div class="pt-find">'+ico('search',19)+'<input type="search" autocomplete="off" maxlength="55" role="combobox" aria-autocomplete="list" aria-controls="pt-options" aria-expanded="false" aria-label="'+T('Tìm nguyên tố','Find an element')+'" placeholder="'+T('Tìm tên, kí hiệu, Z…','Name, symbol, Z…')+'"><div role="listbox" id="pt-options" hidden></div></div>'+
 btn('random',pic.dice+'<span>'+T('Ngẫu nhiên','Random')+'</span>','pt-plain',named(T('Chọn ngẫu nhiên','Random element')))+

 button('labBig',ico('enlarge',19),'pt-plain pt-full','',named(T('Phóng to bảng','Expand table')))+
 '</div></div>';
}
function layout(){
 return controls()+'<div class="pt-work"><div class="pt-left"><div class="pt-legend">'+
 btn('all',T('Tất cả','All'))+
 plural.map((labels,i)=>btn('kind:'+i,'<i></i>'+txt(labels),'c'+i)).join('')+
 btn('bigger',pic.lens+'<span></span>','pt-bigger')+'<div class="pt-smallfilter" aria-live="polite"></div></div><div class="pt-scroll">'+board()+'</div>'+
 '<div class="pt-guide"><span class="pt-tiny-help">'+T('Chọn “Ô lớn” để xem số hiệu, khối lượng và vuốt ngang bảng.','Choose “Larger tiles” to see numbers and masses, then swipe across.')+'</span><span class="pt-lg-help">'+T('Số trên là số hiệu nguyên tử, số dưới là khối lượng làm tròn (amu).','The top number is the atomic number, the bottom number is the rounded mass (amu).')+' '+T('[ ] là số khối của một đồng vị.','[ ] gives an isotope’s mass number.')+'</span></div></div>'+
 '<aside class="pt-side"></aside></div><div class="pt-bottom"><span class="pt-readout" aria-live="polite"></span><div>'+
 button('record',ico('practice',18)+T('Ghi kết quả','Record'),'primary')+
 button('labReset',pic.reload+T('Đặt lại','Reset'),'secondary')+'</div></div>'+
 '<div class="pt-tip" role="tooltip" hidden></div><dialog class="pt-glass"></dialog>';
}
function mount(root,book){
 const panel=root.closest('.expPanel'),wrap=root.closest('.expGrid'),s=book.periodic??=initial();
 panel.classList.add('pt-panel');
 $('.expTitle>span',panel).textContent=T('118 nguyên tố','118 elements');
 wrap.replaceChildren(root);wrap.className='pt-wrap';
 root.className='pt';root.innerHTML=layout();
 const one=sel=>$(sel,root),all=sel=>$$(sel,root),grid=one('.pt-grid'),side=one('.pt-side'),feature=one('.pt-feature'),why=$('#labWhy',panel);
 const box=one('.pt-scroll'),input=one('input'),list=one('#pt-options'),tip=one('.pt-tip'),glass=one('dialog'),cells=all('[data-z]');
 const current=()=>get(book.values[0]),key=k=>one('[data-pt="'+k+'"]');
 $('.labFinding>strong',panel).innerHTML=ico('bulb')+T('Đọc vị trí nguyên tố','Read the position');
 const about=document.createElement('details');about.className='labSource pt-source';
 about.innerHTML='<summary>'+T('Cách đọc bảng và nguồn dữ liệu','Reading the table and data sources')+'</summary>'+
 text2(['Chữ số ở trên là số hiệu nguyên tử Z, bằng số proton. Nguyên tử trung hoà có Z electron. Số ở dưới là khối lượng nguyên tử làm tròn như trong SGK. Số trong ngoặc vuông là số khối của một đồng vị minh hoạ, không phải khối lượng nguyên tử trung bình.','The top number, Z, counts protons. A neutral atom has Z electrons. The bottom number gives a rounded atomic mass as in the textbook. A number in brackets is the mass number of one example isotope, not an average atomic mass.'])+
 text2(['Hàng ngang là chu kì. Cột dọc được đánh số 1–18 và ghi thêm kí hiệu nhóm A, B trong SGK. Hai dãy La–Lu và Ac–Lr lần lượt thuộc chu kì 6 và 7. Màu ô theo cách phân loại của SGK lớp 7. Tính chất của nhiều nguyên tố siêu nặng vẫn đang được nghiên cứu.','Periods run horizontally. Groups 1–18 also carry the textbook’s A and B labels. La–Lu and Ac–Lr are parts of periods 6 and 7 respectively. The colours follow the Grade 7 textbook. Many properties of superheavy elements are still under study.'])+
 text2(['Các vòng K, L, M… minh hoạ số electron từng lớp. Hạt nhân ghi điện tích theo đơn vị e. Vòng tròn và chuyển động chỉ là quy ước minh hoạ, không mô tả quỹ đạo thực hay kích thước thật.','The circles K, L, M… represent electron shells. The nucleus shows its charge in units of e. The motion is schematic and does not show actual electron paths or sizes.'])+
 '<p>SGK Khoa học tự nhiên 7 · Kết nối tri thức với cuộc sống · '+T('Bài 4, tr. 23–31','Lesson 4, pp. 23–31')+'. IUPAC, Periodic Table of the Elements (2022). CIAAW, Abridged Standard Atomic Weights (2024). NIST, Elemental Data Index. Royal Society of Chemistry, Periodic Table.</p>';
 $('#journal',panel).after(about);
 let matches=[],choice=-1;
 function clearSearch(){
  input.value='';matches=[];choice=-1;list.hidden=true;list.innerHTML='';
  input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');
 }
 function showSuggestions(){
  const v=input.value.trim();
  if(!v){clearSearch();return}
  matches=searchFor(v).slice(0,6);choice=matches.length?0:-1;
  list.innerHTML=matches.map((a,i)=>btn('pick:'+a.z,'<b class="c'+a.kind+'">'+a.sym+'</b><span>'+a.name+(alias(a)?' · '+alias(a):'')+'</span><small>'+a.z+'</small>','','role="option" tabindex="-1" id="pt-opt'+i+'"')).join('')||'<span>'+T('Chưa tìm thấy. Thử kí hiệu hoặc số từ 1 đến 118.','No matches. Try a symbol or a number from 1 to 118.')+'</span>';
  list.hidden=false;input.setAttribute('aria-expanded','true');indicate();
 }
 function indicate(){
  all('[role=option]').forEach((el,i)=>el.setAttribute('aria-selected',String(i===choice)));
  if(choice<0)input.removeAttribute('aria-activedescendant');else input.setAttribute('aria-activedescendant','pt-opt'+choice);
 }
 input.addEventListener('input',showSuggestions);
 input.addEventListener('focus',showSuggestions);
 input.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();clearSearch()}
  if(!matches.length)return;
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
   e.preventDefault();choice=(choice+(e.key==='ArrowUp'?-1:1)+matches.length)%matches.length;indicate()
  }
  if(e.key==='Enter'){e.preventDefault();select(matches[choice].z,true)}
 });
 list.addEventListener('pointerdown',e=>e.preventDefault());
 input.addEventListener('blur',()=>{if(!list.hidden)clearSearch()});
 function markFilter(){
  const a=current(), f=s.filter,v=s.value, quiz=s.mode===2;
  let count=0;
  cells.forEach(el=>{
   const t=get(+el.dataset.z), active=quiz?s.round.last===t.z:t===a, pin=s.mode===1&&s.pin===t.z;
   const ok=rankMatch(t,f,v);
   if(ok)count++;
   el.tabIndex=(quiz?(s.round.last||1)===t.z:t===a)?0:-1;
   el.classList.toggle('pt-picked',active&&(!quiz||s.round.solved)&&ok);el.classList.toggle('pt-wrong',active&&quiz&&!s.round.solved);
   el.classList.toggle('pt-pinned',pin&&ok);el.classList.toggle('pt-muted',!ok);
   el.setAttribute('aria-pressed',String(active||pin));
   el.setAttribute('aria-label',quiz&&!s.round.solved?t.z+' · '+t.sym:helpName(t));
  });
  all('[data-pt]').forEach(b=>{
   const [kind,index]=b.dataset.pt.split(':'), n=+index;
   if(['kind','period','group','series','all'].includes(kind)){
    b.setAttribute('aria-pressed',String(kind==='all'?!f:f===kind&&n===v));
    b.classList.toggle('pt-linked',(!quiz||s.round.solved)&&!f&&(kind==='group'&&a.group===n||kind==='period'&&a.period===n||kind==='series'&&a.series&&a.period===n));
   }
  });
  const filterName=f==='kind'?txt(plural[v]):f==='series'?seriesName(v):f==='group'?T('Nhóm ','Group ')+v+' ('+ab[v]+')':T('Chu kì ','Period ')+v;
  one('.pt-smallfilter').innerHTML=f?btn('all',filterName+' · '+count+' '+ico('close',14),'pt-filter',named(T('Bỏ tô sáng','Clear highlight'))):'';
 }
 function shine(){
  const a=current(),n=s.layer;
  all('.pt-modelbox .pt-ring').forEach(el=>{el.classList.toggle('pt-dim',n>=0&&+el.dataset.ring!==n);el.classList.toggle('pt-focus',+el.dataset.ring===n)});
  all('[data-pt^="layer:"]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.pt==='layer:'+n)));
  const line=n===-1?notes(a):T('Lớp ','Shell ')+symbolOf(n)+' · '+a.shells[n]+T(' electron',' electron'+(a.shells[n]===1?'':'s'))+(n===a.shells.length-1?T(' · Lớp ngoài cùng',' · Outermost shell'):'');
  all('[data-lesson-note]').forEach(el=>el.textContent=line);
  root.classList.toggle('pt-stop',s.paused);
 }
 function zoom(){
  const a=current();
  glass.innerHTML=btn('close',ico('close'),'pt-glassclose',named(T('Đóng','Close')))+modelPanel(s,a)+
   '<div class="pt-modal-info">'+catTag(a)+'<strong>'+position(a)+'</strong>'+info(a)+'<div data-lesson-note></div>'+
   text2(a.fact)+'<small>'+T('Mô hình quy ước về các lớp electron, không biểu diễn quỹ đạo thật.','Schematic electron shells, not actual electron paths.')+'</small></div>';
  glass.setAttribute('aria-label',a.name);shine();glass.showModal()
 }
 glass.addEventListener('close',()=>{glass.innerHTML=''});
 function goTo(t){
  const node=cells[t.z-1],r=node.getBoundingClientRect(),container=box.getBoundingClientRect();
  if(r.left<container.left+20||r.right>container.right-8)box.scrollLeft+=r.left+r.width/2-(container.left+container.width/2)
 }
 function filter(f='',v=0){
  if(s.filter===f&&s.value===v)f='';
  s.filter=f;s.value=f?v:0;markFilter()
 }
 function paint(){
  const a=current(),challengeMode=s.mode===2, comparing=s.mode===1;
  root.dataset.mode=s.mode;root.classList.toggle('pt-large',s.large);
  tip.hidden=true;
  all('.pt-modes button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===s.mode)));
  largeLabel();
  input.disabled=key('random').disabled=challengeMode;
  one('[data-act=record]').disabled=challengeMode;
  if(challengeMode){
   const q=s.round;
   feature.innerHTML='<div class="pt-clue">'+pic.cup+'<strong>'+T('Săn tìm nguyên tố','Element hunt')+'</strong><div>'+span(0,4).map(i=>'<i class="'+(i<q.index||q.done||q.solved&&i===q.index?'pt-cleared':i===q.index?'pt-current':'')+'"></i>').join('')+'</div><p>'+T('Chọn đúng ngay lần đầu, không dùng gợi ý để nhận một sao.','Earn a star for a correct first try without hints.')+'</p></div>';
   side.innerHTML=challenge(s);
  }else{
   feature.innerHTML=spotlight(a);
   side.innerHTML=comparing?compare(s,a):explorer(s,a);
  }
  one('.pt-readout').innerHTML=challengeMode?(s.round.done?T('Đã hoàn thành','Completed'):T('Thử thách','Challenge'))+' · '+s.round.points+'/5 '+ico('star',17):'<b>'+a.sym+' · '+a.name+'</b> '+position(a);
  why.closest('.labFinding').hidden=challengeMode;
  if(!challengeMode)why.innerHTML=text2(explain(a))+text2(a.fact,'pt-whyfact');
  markFilter();shine();
 }
 function select(z,bring=false){
  if(!Number.isInteger(z)||z<1||z>118)return;
  const a=get(z);
  clearSearch();
  if(s.mode===2){
   const q=s.round;
   if(q.solved||q.done)return;
   tryTile(q,z);
   if(q.solved){book.values[0]=z;s.filter=''}
  }else{
   book.values[0]=z;
   if(s.mode===1)s.pair=z!==s.pin;
   if(!rankMatch(a,s.filter,s.value))s.filter='';
  }
  s.layer=-1;paint();if(bring){goTo(a);cells[z-1].focus({preventScroll:true})}
 }
 function mode(n){
  if(n===s.mode)return;
  s.mode=n;s.filter='';s.layer=-1;
  if(n===1){s.pin=current().z;s.pair=false}
  if(n===2)s.round=makeRound();
  clearSearch();paint()
 }
 function largeLabel(){
  const name=s.large?T('Thu nhỏ','Fit table'):T('Ô lớn','Larger tiles');
  const b=key('bigger');$('span',b).textContent=name;b.setAttribute('aria-pressed',String(s.large));b.title=name
 }
 root.addEventListener('click',e=>{
  if(e.target===glass){const r=glass.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)glass.close();return}
  const ring=e.target.closest('.pt-modelbox [data-ring]');
  if(ring){const n=+ring.dataset.ring;s.layer=s.layer===n?-1:n;shine();return}
  const b=e.target.closest('[data-pt]');if(!b)return;
  const [op,id]=b.dataset.pt.split(':'),n=+id,q=s.round;tip.hidden=true;
  if(op==='z'||op==='pick'){select(n,op==='pick');return}
  if(op==='mode'){mode(n);return}
  if(op==='random'){select((current().z+Math.floor(Math.random()*117))%118+1,true);return}
  if(op==='layer'){s.layer=s.layer===n?-1:n;shine();return}
  if(op==='motion'){
   s.paused=!s.paused;
   all('[data-pt=motion]').forEach(el=>{el.innerHTML=s.paused?pic.play:pic.pause;el.title=s.paused?T('Chạy mô hình','Play model'):T('Tạm dừng chuyển động','Pause motion');el.setAttribute('aria-label',el.title)});
   shine();return
  }
  if(op==='zoom'){zoom();return}
  if(op==='close'){glass.close();return}
  if(op==='bigger'){s.large=!s.large;root.classList.toggle('pt-large',s.large);largeLabel();goTo(s.mode===2?get(q.last||1):current());return}
  if(op==='all'){filter();return}
  if(['kind','period','group','series'].includes(op)){filter(op,n);return}
  if(op==='pin'){s.pin=current().z;s.pair=false;paint();return}
  if(s.mode!==2)return;
  if(op==='hint')q.usedHint=true;
  if(op==='reveal'&&!q.solved){const z=q.tasks[q.index].z;tryTile(q,z,true);s.filter='';book.values[0]=z;goTo(get(z))}
  if(op==='next'&&q.solved){if(q.index===4)q.done=true;else{q.index++;q.solved=false;q.revealed=false;q.last=0;q.usedHint=false}s.filter=''}
  if(op==='new'){s.round=makeRound();s.filter=''}
  paint()
 });
 grid.addEventListener('keydown',e=>{
  const from=e.target.closest('[data-z]');if(!from||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  const a=get(+from.dataset.z);e.preventDefault();
  const vertical=e.key==='ArrowUp'||e.key==='ArrowDown',back=e.key==='ArrowUp'||e.key==='ArrowLeft';
  const to=e.key==='Home'?get(1):e.key==='End'?get(118):vertical?table.filter(b=>b.col===a.col&&(back?b.row<a.row:b.row>a.row)).sort((x,y)=>Math.abs(x.row-a.row)-Math.abs(y.row-a.row))[0]:table[a.z-1+(back?-1:1)];
  if(to){from.tabIndex=-1;cells[to.z-1].tabIndex=0;goTo(to);cells[to.z-1].focus()}
 });
 grid.addEventListener('pointerover',e=>{
  const el=e.target.closest('[data-z]');if(e.pointerType!=='mouse'||!el||s.mode===2)return;
  const a=get(+el.dataset.z),r=el.getBoundingClientRect();
  tip.innerHTML='<strong>'+a.sym+' · '+a.name+'</strong><span>'+position(a)+'</span>';tip.hidden=false;
  const w=tip.offsetWidth,h=tip.offsetHeight;
  tip.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px';tip.style.top=(r.top>h+10?r.top-h-8:r.bottom+8)+'px';
 });
 grid.addEventListener('pointerout',e=>{if(e.target.closest('[data-z]')&&!e.relatedTarget?.closest?.('[data-z]'))tip.hidden=true});
 grid.addEventListener('pointerleave',()=>tip.hidden=true);
 root.addEventListener('wheel',()=>tip.hidden=true,{passive:true});
 function reset(){
  book.values[0]=11;Object.assign(s,initial(),{round:null});clearSearch();paint();box.scrollLeft=0
 }
 paint();if(s.large)goTo(current());
 return {reset,paint,root}
}
lab.interactive={
 mount(s){const root=$('#lab');root.periodic??=mount(root,s)},
 log,sample(s){return [s.values[0]]},
 action(action,v,b,s){
  const api=$('#lab')?.periodic;if(!api)return false;
  if(action==='labReset'){api.reset();return true}
  if(action==='labBig'){
   const anchor=document.createComment('periodic table'),root=api.root;
   root.before(anchor);modal('<h2>'+txt(lab.title)+'</h2>','zoom pt-fullscreen');
   const d=$('#modal');d.append(root);
   d.addEventListener('close',()=>{if(anchor.isConnected)anchor.replaceWith(root);else root.remove()},{once:true});
   return true
  }
  return false
 }
};
})();
