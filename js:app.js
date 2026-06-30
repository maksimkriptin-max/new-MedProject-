{\rtf1\ansi\ansicpg1251\cocoartf2761
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\csgray\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx560\tx1120\tx1680\tx2240\tx2800\tx3360\tx3920\tx4480\tx5040\tx5600\tx6160\tx6720\pardirnatural\partightenfactor0

\f0\fs22 \cf2 \CocoaLigature0 ```javascript\
document.addEventListener('DOMContentLoaded', function() \{\
    // \uc0\u1048 \u1085 \u1080 \u1094 \u1080 \u1072 \u1083 \u1080 \u1079 \u1072 \u1094 \u1080 \u1103  \u1074 \u1099 \u1087 \u1072 \u1076 \u1072 \u1102 \u1097 \u1080 \u1093  \u1089 \u1087 \u1080 \u1089 \u1082 \u1086 \u1074  \u1087 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 \u1086 \u1074 \
    const drug1Select = document.getElementById('drug1');\
    const drug2Select = document.getElementById('drug2');\
    \
    drugs.forEach(drug => \{\
        const option1 = document.createElement('option');\
        option1.value = drug;\
        option1.textContent = drug;\
        drug1Select.appendChild(option1);\
        \
        const option2 = document.createElement('option');\
        option2.value = drug;\
        option2.textContent = drug;\
        drug2Select.appendChild(option2);\
    \});\
    \
    // \uc0\u1054 \u1073 \u1088 \u1072 \u1073 \u1086 \u1090 \u1095 \u1080 \u1082 \u1080  \u1089 \u1086 \u1073 \u1099 \u1090 \u1080 \u1081  \u1076 \u1083 \u1103  \u1074 \u1082 \u1083 \u1072 \u1076 \u1086 \u1082 \
    const tabButtons = document.querySelectorAll('.tab-btn');\
    tabButtons.forEach(button => \{\
        button.addEventListener('click', function() \{\
            // \uc0\u1059 \u1073 \u1080 \u1088 \u1072 \u1077 \u1084  \u1072 \u1082 \u1090 \u1080 \u1074 \u1085 \u1099 \u1081  \u1082 \u1083 \u1072 \u1089 \u1089  \u1091  \u1074 \u1089 \u1077 \u1093  \u1082 \u1085 \u1086 \u1087 \u1086 \u1082  \u1080  \u1074 \u1082 \u1083 \u1072 \u1076 \u1086 \u1082 \
            document.querySelectorAll('.tab-btn').forEach(btn => \
btn.classList.remove('active'));\
            document.querySelectorAll('.tab-content').forEach(content => \
content.classList.remove('active'));\
            \
            // \uc0\u1044 \u1086 \u1073 \u1072 \u1074 \u1083 \u1103 \u1077 \u1084  \u1072 \u1082 \u1090 \u1080 \u1074 \u1085 \u1099 \u1081  \u1082 \u1083 \u1072 \u1089 \u1089  \u1082  \u1090 \u1077 \u1082 \u1091 \u1097 \u1077 \u1081  \u1082 \u1085 \u1086 \u1087 \u1082 \u1077 \
            this.classList.add('active');\
            \
            // \uc0\u1055 \u1086 \u1082 \u1072 \u1079 \u1099 \u1074 \u1072 \u1077 \u1084  \u1089 \u1086 \u1086 \u1090 \u1074 \u1077 \u1090 \u1089 \u1090 \u1074 \u1091 \u1102 \u1097 \u1091 \u1102  \u1074 \u1082 \u1083 \u1072 \u1076 \u1082 \u1091 \
            const tabId = this.getAttribute('data-tab');\
            document.getElementById(tabId).classList.add('active');\
        \});\
    \});\
    \
    // \uc0\u1054 \u1073 \u1088 \u1072 \u1073 \u1086 \u1090 \u1095 \u1080 \u1082  \u1087 \u1086 \u1080 \u1089 \u1082 \u1072  \u1079 \u1072 \u1073 \u1086 \u1083 \u1077 \u1074 \u1072 \u1085 \u1080 \u1081 \
    const searchBtn = document.getElementById('search-btn');\
    const diseaseSearch = document.getElementById('disease-search');\
    const diseaseResults = document.getElementById('disease-results');\
    \
    searchBtn.addEventListener('click', searchDisease);\
    diseaseSearch.addEventListener('keypress', function(e) \{\
        if (e.key === 'Enter') \{\
            searchDisease();\
        \}\
    \});\
    \
    function searchDisease() \{\
        const searchTerm = diseaseSearch.value.toLowerCase().trim();\
        if (!searchTerm) \{\
            diseaseResults.innerHTML = '<p>\uc0\u1055 \u1086 \u1078 \u1072 \u1083 \u1091 \u1081 \u1089 \u1090 \u1072 , \u1074 \u1074 \u1077 \u1076 \u1080 \u1090 \u1077  \u1085 \u1072 \u1079 \u1074 \u1072 \u1085 \u1080 \u1077  \
\uc0\u1079 \u1072 \u1073 \u1086 \u1083 \u1077 \u1074 \u1072 \u1085 \u1080 \u1103 .</p>';\
            return;\
        \}\
        \
        let found = false;\
        let resultHTML = '';\
        \
        for (const disease in diseases) \{\
            if (disease.includes(searchTerm)) \{\
                found = true;\
                const info = diseases[disease];\
                resultHTML += `\
                    <div class="disease-card">\
                        <h3>$\{disease.charAt(0).toUpperCase() + \
disease.slice(1)\}</h3>\
                        <p><strong>\uc0\u1054 \u1087 \u1080 \u1089 \u1072 \u1085 \u1080 \u1077 :</strong> \
$\{info.description\}</p>\
                        <p><strong>\uc0\u1057 \u1080 \u1084 \u1087 \u1090 \u1086 \u1084 \u1099 :</strong> $\{info.symptoms\}</p>\
                        <p><strong>\uc0\u1050 \u1086 \u1085 \u1074 \u1077 \u1085 \u1094 \u1080 \u1086 \u1085 \u1072 \u1083 \u1100 \u1085 \u1086 \u1077  \u1083 \u1077 \u1095 \u1077 \u1085 \u1080 \u1077 :</strong> \
$\{info.conventional_treatment\}</p>\
                        <h4>\uc0\u1053 \u1072 \u1088 \u1086 \u1076 \u1085 \u1099 \u1077  \u1084 \u1077 \u1090 \u1086 \u1076 \u1099  \u1083 \u1077 \u1095 \u1077 \u1085 \u1080 \u1103 :</h4>\
                        <ul>\
                `;\
                \
                info.remedies.forEach(remedy => \{\
                    resultHTML += `\
                        <li>\
                            <strong>$\{remedy.name\}:</strong> \
$\{remedy.description\} \
                            <span \
class="effectiveness-badge">\uc0\u1069 \u1092 \u1092 \u1077 \u1082 \u1090 \u1080 \u1074 \u1085 \u1086 \u1089 \u1090 \u1100 : $\{remedy.effectiveness\}</span>\
                        </li>\
                    `;\
                \});\
                \
                resultHTML += `\
                        </ul>\
                    </div>\
                `;\
            \}\
        \}\
        \
        if (!found) \{\
            diseaseResults.innerHTML = '<p>\uc0\u1048 \u1085 \u1092 \u1086 \u1088 \u1084 \u1072 \u1094 \u1080 \u1103  \u1086  \u1079 \u1072 \u1073 \u1086 \u1083 \u1077 \u1074 \u1072 \u1085 \u1080 \u1080  \u1085 \u1077  \
\uc0\u1085 \u1072 \u1081 \u1076 \u1077 \u1085 \u1072 . \u1055 \u1086 \u1087 \u1088 \u1086 \u1073 \u1091 \u1081 \u1090 \u1077  \u1076 \u1088 \u1091 \u1075 \u1086 \u1077  \u1085 \u1072 \u1079 \u1074 \u1072 \u1085 \u1080 \u1077 .</p>';\
        \} else \{\
            diseaseResults.innerHTML = resultHTML;\
        \}\
    \}\
    \
    // \uc0\u1054 \u1073 \u1088 \u1072 \u1073 \u1086 \u1090 \u1095 \u1080 \u1082  \u1072 \u1085 \u1072 \u1083 \u1080 \u1079 \u1072  \u1089 \u1086 \u1074 \u1084 \u1077 \u1089 \u1090 \u1080 \u1084 \u1086 \u1089 \u1090 \u1080 \
    const analyzeBtn = document.getElementById('analyze-btn');\
    const compatibilityResult = \
document.getElementById('compatibility-result');\
    \
    analyzeBtn.addEventListener('click', analyzeCompatibility);\
    \
    function analyzeCompatibility() \{\
        const drug1 = drug1Select.value;\
        const drug2 = drug2Select.value;\
        \
        if (!drug1 || !drug2) \{\
            compatibilityResult.innerHTML = '<p \
class="compatibility-warning">\uc0\u1055 \u1086 \u1078 \u1072 \u1083 \u1091 \u1081 \u1089 \u1090 \u1072 , \u1074 \u1099 \u1073 \u1077 \u1088 \u1080 \u1090 \u1077  \u1086 \u1073 \u1072  \u1087 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 \u1072  \u1076 \u1083 \u1103  \
\uc0\u1072 \u1085 \u1072 \u1083 \u1080 \u1079 \u1072 .</p>';\
            return;\
        \}\
        \
        if (drug1 === drug2) \{\
            compatibilityResult.innerHTML = '<p \
class="compatibility-warning">\uc0\u1042 \u1099 \u1073 \u1088 \u1072 \u1085  \u1086 \u1076 \u1080 \u1085  \u1080  \u1090 \u1086 \u1090  \u1078 \u1077  \u1087 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 . \
\uc0\u1057 \u1086 \u1074 \u1084 \u1077 \u1089 \u1090 \u1080 \u1084 \u1086 \u1089 \u1090 \u1100 : \u1073 \u1077 \u1079 \u1086 \u1087 \u1072 \u1089 \u1085 \u1086 .</p>';\
            return;\
        \}\
        \
        const index1 = drugs.indexOf(drug1);\
        const index2 = drugs.indexOf(drug2);\
        \
        if (index1 === -1 || index2 === -1) \{\
            compatibilityResult.innerHTML = '<p \
class="compatibility-warning">\uc0\u1054 \u1096 \u1080 \u1073 \u1082 \u1072 : \u1086 \u1076 \u1080 \u1085  \u1080 \u1079  \u1087 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 \u1086 \u1074  \u1085 \u1077  \u1085 \u1072 \u1081 \u1076 \u1077 \u1085  \u1074  \u1073 \u1072 \u1079 \u1077  \
\uc0\u1076 \u1072 \u1085 \u1085 \u1099 \u1093 .</p>';\
            return;\
        \}\
        \
        const compatibilityLevel = compatibilityMatrix[index1][index2];\
        let resultText = '';\
        let resultClass = '';\
        \
        switch(compatibilityLevel) \{\
            case 0:\
                resultText = `\uc0\u1057 \u1086 \u1074 \u1084 \u1077 \u1089 \u1090 \u1080 \u1084 \u1086 \u1089 \u1090 \u1100  \u1087 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 \u1086 \u1074  "$\{drug1\}" \u1080  \
"$\{drug2\}": <span class="compatibility-safe">\uc0\u1041 \u1045 \u1047 \u1054 \u1055 \u1040 \u1057 \u1053 \u1054 </span>. \
                              \uc0\u1055 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 \u1099  \u1084 \u1086 \u1078 \u1085 \u1086  \u1087 \u1088 \u1080 \u1085 \u1080 \u1084 \u1072 \u1090 \u1100  \u1086 \u1076 \u1085 \u1086 \u1074 \u1088 \u1077 \u1084 \u1077 \u1085 \u1085 \u1086 , \
\uc0\u1089 \u1077 \u1088 \u1100 \u1077 \u1079 \u1085 \u1099 \u1093  \u1074 \u1079 \u1072 \u1080 \u1084 \u1086 \u1076 \u1077 \u1081 \u1089 \u1090 \u1074 \u1080 \u1081  \u1085 \u1077  \u1074 \u1099 \u1103 \u1074 \u1083 \u1077 \u1085 \u1086 .`;\
                resultClass = 'compatibility-safe';\
                break;\
            case 1:\
                resultText = `\uc0\u1057 \u1086 \u1074 \u1084 \u1077 \u1089 \u1090 \u1080 \u1084 \u1086 \u1089 \u1090 \u1100  \u1087 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 \u1086 \u1074  "$\{drug1\}" \u1080  \
"$\{drug2\}": <span class="compatibility-warning">\uc0\u1054 \u1057 \u1058 \u1054 \u1056 \u1054 \u1046 \u1053 \u1054 </span>. \
                              \uc0\u1042 \u1086 \u1079 \u1084 \u1086 \u1078 \u1085 \u1099  \u1091 \u1084 \u1077 \u1088 \u1077 \u1085 \u1085 \u1099 \u1077  \u1074 \u1079 \u1072 \u1080 \u1084 \u1086 \u1076 \u1077 \u1081 \u1089 \u1090 \u1074 \u1080 \u1103 . \
\uc0\u1056 \u1077 \u1082 \u1086 \u1084 \u1077 \u1085 \u1076 \u1091 \u1077 \u1090 \u1089 \u1103  \u1087 \u1088 \u1086 \u1082 \u1086 \u1085 \u1089 \u1091 \u1083 \u1100 \u1090 \u1080 \u1088 \u1086 \u1074 \u1072 \u1090 \u1100 \u1089 \u1103  \u1089  \u1074 \u1088 \u1072 \u1095 \u1086 \u1084  \u1087 \u1077 \u1088 \u1077 \u1076  \u1086 \u1076 \u1085 \u1086 \u1074 \u1088 \u1077 \u1084 \u1077 \u1085 \u1085 \u1099 \u1084  \
\uc0\u1087 \u1088 \u1080 \u1084 \u1077 \u1085 \u1077 \u1085 \u1080 \u1077 \u1084 .`;\
                resultClass = 'compatibility-warning';\
                break;\
            case 2:\
                resultText = `\uc0\u1057 \u1086 \u1074 \u1084 \u1077 \u1089 \u1090 \u1080 \u1084 \u1086 \u1089 \u1090 \u1100  \u1087 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 \u1086 \u1074  "$\{drug1\}" \u1080  \
"$\{drug2\}": <span class="compatibility-danger">\uc0\u1054 \u1055 \u1040 \u1057 \u1053 \u1054 </span>. \
                              \uc0\u1057 \u1080 \u1083 \u1100 \u1085 \u1086 \u1077  \u1074 \u1079 \u1072 \u1080 \u1084 \u1086 \u1076 \u1077 \u1081 \u1089 \u1090 \u1074 \u1080 \u1077  \u1087 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 \u1086 \u1074 . \u1053 \u1077  \
\uc0\u1088 \u1077 \u1082 \u1086 \u1084 \u1077 \u1085 \u1076 \u1091 \u1077 \u1090 \u1089 \u1103  \u1087 \u1088 \u1080 \u1085 \u1080 \u1084 \u1072 \u1090 \u1100  \u1086 \u1076 \u1085 \u1086 \u1074 \u1088 \u1077 \u1084 \u1077 \u1085 \u1085 \u1086  \u1073 \u1077 \u1079  \u1089 \u1090 \u1088 \u1086 \u1075 \u1086 \u1075 \u1086  \u1084 \u1077 \u1076 \u1080 \u1094 \u1080 \u1085 \u1089 \u1082 \u1086 \u1075 \u1086  \u1082 \u1086 \u1085 \u1090 \u1088 \u1086 \u1083 \u1103 .`;\
                resultClass = 'compatibility-danger';\
                break;\
            default:\
                resultText = `\uc0\u1057 \u1086 \u1074 \u1084 \u1077 \u1089 \u1090 \u1080 \u1084 \u1086 \u1089 \u1090 \u1100  \u1087 \u1088 \u1077 \u1087 \u1072 \u1088 \u1072 \u1090 \u1086 \u1074  "$\{drug1\}" \u1080  \
"$\{drug2\}": \uc0\u1085 \u1077 \u1080 \u1079 \u1074 \u1077 \u1089 \u1090 \u1085 \u1072 . \u1056 \u1077 \u1082 \u1086 \u1084 \u1077 \u1085 \u1076 \u1091 \u1077 \u1090 \u1089 \u1103  \u1087 \u1088 \u1086 \u1082 \u1086 \u1085 \u1089 \u1091 \u1083 \u1100 \u1090 \u1080 \u1088 \u1086 \u1074 \u1072 \u1090 \u1100 \u1089 \u1103  \u1089  \u1074 \u1088 \u1072 \u1095 \u1086 \u1084 .`;\
        \}\
        \
        compatibilityResult.innerHTML = `<h4>\uc0\u1056 \u1077 \u1079 \u1091 \u1083 \u1100 \u1090 \u1072 \u1090  \
\uc0\u1072 \u1085 \u1072 \u1083 \u1080 \u1079 \u1072 </h4><p>$\{resultText\}</p>`;\
    \}\
    \
    // \uc0\u1048 \u1085 \u1080 \u1094 \u1080 \u1072 \u1083 \u1080 \u1079 \u1072 \u1094 \u1080 \u1103  \u1085 \u1072 \u1095 \u1072 \u1083 \u1100 \u1085 \u1086 \u1075 \u1086  \u1089 \u1086 \u1089 \u1090 \u1086 \u1103 \u1085 \u1080 \u1103 \
    searchDisease(); // \uc0\u1055 \u1086 \u1082 \u1072 \u1079 \u1099 \u1074 \u1072 \u1077 \u1084  \u1087 \u1088 \u1080 \u1084 \u1077 \u1088  \u1088 \u1077 \u1079 \u1091 \u1083 \u1100 \u1090 \u1072 \u1090 \u1086 \u1074 \
\});\
```}