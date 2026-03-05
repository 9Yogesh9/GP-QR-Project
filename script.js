
// Your Data
const rationData =
    [
        {
            "registration_number": "272005781671",
            "members": [
                { "name_en": "RAJU RAMAJI KUKUTAKAR", "name_mr": "राजू रामाजी कुकुटकर", "age": 58, "aadhar": "XXXX XXXX 3883", "relation": "HUSBAND", "gender": "MALE" },
                { "name_en": "MUKTA RAJUJI KUKUTKAR", "name_mr": "मुक्ता राजूजी कुकुटकर", "age": 47, "aadhar": "XXXX XXXX 4763", "relation": "SELF", "gender": "FEMALE" },
                { "name_en": "VAIBHAV RAJUJI KUKUTKAR", "name_mr": "वैभव राजूजी कुकुटकर", "age": 33, "aadhar": "XXXX XXXX 2051", "relation": "SON", "gender": "MALE" },
                { "name_en": "VISHAL RAJUJI KUKUTKAR", "name_mr": "विशाल राजूजी कुकुटकर", "age": 31, "aadhar": "XXXX XXXX 5300", "relation": "SON", "gender": "MALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005781671",
                "फार्मर आयडी": "F7892",
                "कर माहिती": {
                    "घरपट्टी": "३२०",
                    "नळ आहे की नाही": "होय",
                    "पाणी पट्टी": "५००",
                    "एकूण कर": "८२०"
                }
            }
        },
        {
            "registration_number": "272005784603",
            "members": [
                { "name_en": "MORESHWAR BAPURAO DUGRAWAR", "name_mr": "मोरेश्वर बापूराव दुग्रवार", "age": 54, "aadhar": "XXXX XXXX 1637", "relation": "SELF", "gender": "MALE" },
                { "name_en": "MANGALA MORESHWAR DRUGWAR", "name_mr": "मंगला मोरेश्वर दुग्रवार", "age": 41, "aadhar": "XXXX XXXX 8328", "relation": "WIFE", "gender": "FEMALE" },
                { "name_en": "PRAVIN MORESHWAR DRUGWAR", "name_mr": "प्रवीण मोरेश्वर दुग्रवार", "age": 27, "aadhar": "XXXX XXXX 4028", "relation": "SON", "gender": "MALE" },
                { "name_en": "PRAFUL MORESHWARJI DRUGWAR", "name_mr": "प्रफुल मोरेश्वरजी दुग्रवार", "age": 29, "aadhar": "XXXX XXXX 4133", "relation": "SON", "gender": "MALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005784603",
                "फार्मर आयडी": "F1023",
                "कर माहिती": {
                    "घरपट्टी": "४५०",
                    "नळ आहे की नाही": "नाही",
                    "पाणी पट्टी": "०",
                    "एकूण कर": "४५०"
                }
            }
        },
        {
            "registration_number": "272005784610",
            "members": [
                { "name_en": "ISHWARI DHARMENDRA BANKAR", "name_mr": "ईश्वरी धर्मेंद्र बनकर", "age": 10, "aadhar": "XXXX XXXX 9356", "relation": "DAUGHTER", "gender": "FEMALE" },
                { "name_en": "DHARMENDRA NILKANTHRAO BANKAR", "name_mr": "धर्मेंद्र नीलकंठराव बनकर", "age": 47, "aadhar": "XXXX XXXX 0876", "relation": "SELF", "gender": "MALE" },
                { "name_en": "MADHURI DHARMENDRA BANKAR", "name_mr": "माधुरी धर्मेंद्र बनकर", "age": 34, "aadhar": "XXXX XXXX 3070", "relation": "WIFE", "gender": "FEMALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005784610",
                "फार्मर आयडी": "F2938",
                "कर माहिती": {
                    "घरपट्टी": "३००",
                    "नळ आहे की नाही": "होय",
                    "पाणी पट्टी": "४००",
                    "एकूण कर": "७००"
                }
            }
        },
        {
            "registration_number": "272005784633",
            "members": [
                { "name_en": "RAMKRUSHNA VADAGUJI SATGHARE", "name_mr": "रामकृष्ण वडगुजी सातघरे", "age": 54, "aadhar": "XXXX XXXX 8789", "relation": "SELF", "gender": "MALE" },
                { "name_en": "SUNITA RAMKRUSHNA SATGHARE", "name_mr": "सुनीता रामकृष्ण सातघरे", "age": 59, "aadhar": "XXXX XXXX 5926", "relation": "WIFE", "gender": "FEMALE" },
                { "name_en": "ASHISH RAMKRUSHNA SATGHARE", "name_mr": "आशीष रामकृष्ण सातघरे", "age": 34, "aadhar": "XXXX XXXX 5428", "relation": "SON", "gender": "MALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005784633",
                "फार्मर आयडी": "F4829",
                "कर माहिती": {
                    "घरपट्टी": "५००",
                    "नळ आहे की नाही": "होय",
                    "पाणी पट्टी": "५००",
                    "एकूण कर": "१०००"
                }
            }
        },
        {
            "registration_number": "272005784636",
            "members": [
                { "name_en": "SANTOSHA KKHELKAR", "name_mr": "संतोष खेलकर", "age": 58, "aadhar": "XXXX XXXX 6553", "relation": "SELF", "gender": "MALE" },
                { "name_en": "SUNITA SANTOSH KHELKAR", "name_mr": "सुनीता संतोष खेलकर", "age": 47, "aadhar": "XXXX XXXX 1263", "relation": "WIFE", "gender": "FEMALE" },
                { "name_en": "KAPIL", "name_mr": "कपिल", "age": 22, "aadhar": "XXXX XXXX 8063", "relation": "SON", "gender": "MALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005784636",
                "फार्मर आयडी": "F9930",
                "कर माहिती": {
                    "घरपट्टी": "२५०",
                    "नळ आहे की नाही": "नाही",
                    "पाणी पट्टी": "०",
                    "एकूण कर": "२५०"
                }
            }
        },
        {
            "registration_number": "272005784639",
            "members": [
                { "name_en": "SUBHASH MANESHWAR KUMBHARE", "name_mr": "सुभाष मानेश्वर कुंभारे", "age": 55, "aadhar": "XXXX XXXX 2722", "relation": "SELF", "gender": "MALE" },
                { "name_en": "SIMA SUBHASH KUMBHARE", "name_mr": "सीमा सुभाष कुंभारे", "age": 44, "aadhar": "XXXX XXXX 4440", "relation": "WIFE", "gender": "FEMALE" },
                { "name_en": "PAWAN SUBHASH KUMBHARE", "name_mr": "पवन सुभाष कुंभारे", "age": 28, "aadhar": "XXXX XXXX 7403", "relation": "SON", "gender": "MALE" },
                { "name_en": "ROSHAN SUBHASHRAO KUMBHARE", "name_mr": "रोशन सुभाषराव कुंभारे", "age": 25, "aadhar": "XXXX XXXX 5888", "relation": "SON", "gender": "MALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005784639",
                "फार्मर आयडी": "F3392",
                "कर माहिती": {
                    "घरपट्टी": "६००",
                    "नळ आहे की नाही": "होय",
                    "पाणी पट्टी": "६००",
                    "एकूण कर": "१२००"
                }
            }
        },
        {
            "registration_number": "272005784641",
            "members": [
                { "name_en": "YASH ANIL MASRAM", "name_mr": "यश अनिल मसराम", "age": 4, "aadhar": "XXXX XXXX 8798", "relation": "GRAND SON", "gender": "MALE" },
                { "name_en": "OMESH ANIL MASRAM", "name_mr": "ओमेश अनिल मसराम", "age": 7, "aadhar": "XXXX XXXX 9711", "relation": "GRAND SON", "gender": "MALE" },
                { "name_en": "KISANAJI KAWDUJI MASRAM", "name_mr": "किसानजी कावडूजी मसराम", "age": 64, "aadhar": "XXXX XXXX 6190", "relation": "HUSBAND'S YOUNGER BROTHER", "gender": "MALE" },
                { "name_en": "KALA KISANA MASARAM", "name_mr": "काला किसाना मसराम", "age": 59, "aadhar": "XXXX XXXX 4353", "relation": "SELF", "gender": "FEMALE" },
                { "name_en": "ANIL KISANAJI MASRAM", "name_mr": "अनिल किसानजी मसराम", "age": 38, "aadhar": "XXXX XXXX 6848", "relation": "SON", "gender": "MALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005784641",
                "फार्मर आयडी": "F1010",
                "कर माहिती": {
                    "घरपट्टी": "३५०",
                    "नळ आहे की नाही": "होय",
                    "पाणी पट्टी": "४५०",
                    "एकूण कर": "८००"
                }
            }
        },
        {
            "registration_number": "272005784644",
            "members": [
                { "name_en": "NARAYAN NAMDEO KAMADI", "name_mr": "नारायण नामदेव कामडी", "age": 64, "aadhar": "XXXX XXXX 1070", "relation": "SELF", "gender": "MALE" },
                { "name_en": "SUNITA NARAYAN KAMADI", "name_mr": "सुनीता नारायण कामडी", "age": 59, "aadhar": "XXXX XXXX 1437", "relation": "WIFE", "gender": "FEMALE" },
                { "name_en": "PRIYA", "name_mr": "प्रिया", "age": 25, "aadhar": "XXXX XXXX 5450", "relation": "DAUGHTER", "gender": "FEMALE" },
                { "name_en": "KAVITA", "name_mr": "कविता", "age": 27, "aadhar": "XXXX XXXX 1399", "relation": "DAUGHTER", "gender": "FEMALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005784644",
                "फार्मर आयडी": "F7762",
                "कर माहिती": {
                    "घरपट्टी": "४००",
                    "नळ आहे की नाही": "होय",
                    "पाणी पट्टी": "४००",
                    "एकूण कर": "८००"
                }
            }
        },
        {
            "registration_number": "272005784646",
            "members": [
                { "name_en": "DEVKABAI MAHADEORAO TALVEKAR", "name_mr": "देवकाबाई महादेवराव तळवेकर", "age": 68, "aadhar": "XXXX XXXX 8335", "relation": "WIFE", "gender": "FEMALE" },
                { "name_en": "MAHADEVRAO TANBAJI TALAWEKAR", "name_mr": "महादेवराव तानबाजी तळवेकर", "age": 66, "aadhar": "XXXX XXXX 7579", "relation": "SELF", "gender": "MALE" },
                { "name_en": "SANDIP MAHADEVRAO TALVEKAR", "name_mr": "संदीप महादेवराव तळवेकर", "age": 39, "aadhar": "XXXX XXXX 0892", "relation": "SON", "gender": "MALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005784646",
                "फार्मर आयडी": "F2219",
                "कर माहिती": {
                    "घरपट्टी": "५५०",
                    "नळ आहे की नाही": "नाही",
                    "पाणी पट्टी": "०",
                    "एकूण कर": "५५०"
                }
            }
        },
        {
            "registration_number": "272005784650",
            "members": [
                { "name_en": "SHARAD NAMDEV TALWEKAR", "name_mr": "शरद नामदेव तळवेकर", "age": 62, "aadhar": "XXXX XXXX 4504", "relation": "SELF", "gender": "MALE" },
                { "name_en": "SHOBHABAI SHARADRAO TALWEKAR", "name_mr": "शोभाबाई शरदराव तळवेकर", "age": 57, "aadhar": "XXXX XXXX 4520", "relation": "WIFE", "gender": "FEMALE" },
                { "name_en": "PRAFUL SHARADRAO TALAWEKAR", "name_mr": "प्रफुल शरदराव तळवेकर", "age": 38, "aadhar": "XXXX XXXX 9661", "relation": "SON", "gender": "MALE" },
                { "name_en": "SONALI MANOJ SOMNATHE", "name_mr": "सोनाली मनोज सोमनाथे", "age": 33, "aadhar": "XXXX XXXX 5945", "relation": "DAUGHTER", "gender": "FEMALE" },
                { "name_en": "SHUBHAM SHARADRAO TALVEKAR", "name_mr": "शुभम शरदराव तळवेकर", "age": 31, "aadhar": "XXXX XXXX 1865", "relation": "SON", "gender": "MALE" }
            ],
            "इतर_माहिती": {
                "रेशन कार्ड क्रमांक": "272005784650",
                "फार्मर आयडी": "F8821",
                "कर माहिती": {
                    "घरपट्टी": "३००",
                    "नळ आहे की नाही": "होय",
                    "पाणी पट्टी": "५००",
                    "एकूण कर": "८००"
                }
            }
        }
    ];


// Helper function to render member table rows
const renderMemberRows = (members) => 
    members.map(m => `<tr><td>${m.name_en}</td><td>${m.age}</td><td>${m.gender}</td><td>${m.relation}</td></tr>`).join('');

// Helper function to render member cards
const renderMemberCards = (members) => 
    members.map(m => `<div class="member-card"><p><strong>Name:</strong> ${m.name_en}</p><p><strong>Age:</strong> ${m.age} | <strong>Gender:</strong> ${m.gender}</p><p><strong>Relation:</strong> ${m.relation}</p></div>`).join('');

// Helper function to render tax information
const renderTaxInfo = (tax) => {
    const fields = ['घरपट्टी', 'नळ आहे की नाही', 'पाणी पट्टी'];
    return fields.map(f => `<tr><td>${f}</td><td>${tax[f]}</td></tr>`).join('') + 
           `<tr><td><strong>एकूण कर</strong></td><td><strong>${tax["एकूण कर"]}</strong></td></tr>`;
};

function displayData() {
    const displayArea = document.getElementById('display-area');
    const record = rationData.find(item => item.registration_number === new URLSearchParams(window.location.search).get('registration_number'));

    if (!record) {
        displayArea.innerHTML = '<p class="error">Record not found!</p>';
        return;
    }

    const info = record.इतर_माहिती;
    const tax = info["कर माहिती"];

    const html = `
        <h3>रेशन कार्ड क्रमांक: ${record.registration_number}</h3>
        <div class="table-wrapper">
            <table><thead><tr><th>Name</th><th>Age</th><th>Gender</th><th>Relation</th></tr></thead>
            <tbody>${renderMemberRows(record.members)}</tbody></table>
        </div>
        ${renderMemberCards(record.members)}
        <h4 style="margin-top:30px">इतर माहिती (Other Information)</h4>
        <div class="table-wrapper">
            <table><thead><tr><th>Description</th><th>Details</th></tr></thead>
            <tbody>
                <tr><td>रेशन कार्ड क्रमांक</td><td>${info["रेशन कार्ड क्रमांक"]}</td></tr>
                <tr><td>फार्मर आयडी</td><td>${info["फार्मर आयडी"]}</td></tr>
                ${renderTaxInfo(tax)}
            </tbody></table>
        </div>
        <div class="member-card">
            <p><strong>रेशन कार्ड:</strong> ${info["रेशन कार्ड क्रमांक"]}</p>
            <p><strong>फार्मर आयडी:</strong> ${info["फार्मर आयडी"]}</p>
            <p><strong>घरपट्टी:</strong> ${tax["घरपट्टी"]} | <strong>नळ:</strong> ${tax["नळ आहे की नाही"]}</p>
            <p><strong>पाणी पट्टी:</strong> ${tax["पाणी पट्टी"]} | <strong>एकूण कर:</strong> ${tax["एकूण कर"]}</p>
        </div>`;

    displayArea.innerHTML = html;
}

window.onload = displayData;