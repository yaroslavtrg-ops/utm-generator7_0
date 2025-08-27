
const geoOptions = `
Украина ua
Россия ru
Беларусь rb
Европа europa
Весь_мир ww
Азия asia
Турция tr
Евросоюз eu
СНГ sng
Курорты Resorts
Австралия AU
Австрия AT
Азербайджан AZ
Албания AL
Алжир DZ
Ангилья_o_(GB) AI
Ангола AO
Андорра AD
Антарктика AQ
Антигуа_и_Барбуда AG
Антильские_о-ва_(NL) AN
Аргентина AR
Армения AM
Аруба AW
Афганистан AF
Багамы BS
Бангладеш BD
Барбадос BB
Бахрейн BH
Беларусь BY
Белиз BZ
Бельгия BE
Бенин BJ
Бермуды BM
Бове_о._(NO) BV
Болгария BG
Боливия BO
Босния_и_Герцеговина BA
Ботсвана BW
Бразилия BR
Бруней_Дарассалам BN
Буркина-Фасо BF
Бурунди BI
Бутан BT
...`.trim().split('\n');

const services = `
Румыния gr_rom
Болгария gr_bulg
Карта_Поляка karta_polyaka
Гражданство_Польши gr_pol
Гражданство_ЕС gr_es
ВНЖ_Австрии vnz_austria
ВНЖ_Венгрии hung
ВНЖ_Германии vnz_germany
ВНЖ_Греции vnz_greece
ВНЖ_Испании vnz_spain
ВНЖ_Италии vnz_italy
ВНЖ_Кипра vnz_cyprus
ВНЖ_Португалии vnz_portugal
ВНЖ_Франции vnzh_france
ВНЖ_Черногории vnz_montenegro
Гр._Австрии gr_austria
...`.trim().split('\n');

const authors = [
    ["Незлобин", "nezlob"],
    ["Dream and travel", "dream_and_travel"],
    ["Туристы", "Turisty"],
    ["Столица Мира", "stolica_mira"],
    ["Юлия Титова", "titova"],
    ["Элла Аверина", "ella"],
    ["Павел Михалев", "mihalev"],
    ["Вильде", "vilde"],
    ["Астахов", "astakhov"],
    ["AI", "ai"]
];

function transliterate(text) {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]/g, "_");
}

function fillSelect(selectId, dataList) {
    const select = document.getElementById(selectId);
    dataList.forEach(item => {
        const [label, value] = item.trim().split(/ (.+)/);
        const option = document.createElement("option");
        option.text = label;
        option.value = value;
        select.add(option);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    fillSelect("geoSelect", geoOptions);
    fillSelect("serviceSelect", services);
    fillSelect("authorSelect", authors.map(([label, val]) => label + " " + val));

    const authorSelect = document.getElementById("authorSelect");
    const aiNameInput = document.getElementById("aiName");

    authorSelect.addEventListener("change", () => {
        aiNameInput.style.display = authorSelect.value === "ai" ? "block" : "none";
    });

    document.querySelectorAll("input, select").forEach(el => {
        el.addEventListener("input", generateUTMs);
    });

    function generateUTMs() {
        const campaign = [
            document.getElementById("audienceType").value,
            document.getElementById("customValue").value,
            document.getElementById("geoSelect").value,
            document.getElementById("trafficTarget").value
        ].filter(Boolean).map(transliterate).join("_");

        const content = [
            transliterate(document.getElementById("adDescription").value),
            document.getElementById("serviceSelect").value,
            document.getElementById("authorSelect").value === "ai"
                ? "ai_" + transliterate(document.getElementById("aiName").value)
                : document.getElementById("authorSelect").value,
            transliterate(document.getElementById("videoName").value)
        ].filter(Boolean).join("_");

        document.getElementById("utmCampaignOutput").textContent = campaign;
        document.getElementById("utmContentOutput").textContent = content;
    }
});
