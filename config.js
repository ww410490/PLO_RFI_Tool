// 在這裡自由增減您的範圍清單，按鈕會依照順序自動產生
window.PLO_CONFIG = {
    positions: [
        { id: "UTG",          name: "UTG Open",        file: "data-utg.js" },
        { id: "MP",           name: "MP Open",         file: "data-mp.js" },
        { id: "CO",           name: "CO Open",         file: "data-co.js" },
        { id: "BTN",          name: "BTN Open",        file: "data-btn.js" },
        { id: "SB",           name: "SB Open",         file: "data-sb.js" },
        
        // 💡 未來想增加新範圍，直接在下面加一行即可：
        { id: "SB_3B_BTN",    name: "SB 3Bet vs BTN Open",  file: "data-sb-3b-btn.js" },
        { id: "SB_CALL_BTN",    name: "SB Call vs BTN Open",  file: "data-sb-call-btn.js" },
        { id: "BB_3B_BTN",    name: "BB 3Bet vs BTN Open",  file: "data-bb-3b-btn.js" },
        { id: "BB_CALL_BTN",    name: "BB Call vs BTN Open",  file: "data-bb-call-btn.js" },
        { id: "BB_3B_SB",  name: "BB 3Bet vs SB Open",   file: "data-bb-3b-sb.js" },
        { id: "BB_CALL_SB",  name: "BB Call vs SB Open",   file: "data-bb-call-sb.js" }
    ]
};