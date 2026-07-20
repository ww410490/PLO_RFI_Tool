// 在這裡自由增減您的範圍清單，按鈕會依照順序自動產生
window.PLO_CONFIG = {
    positions: [
        { id: "UTG",          name: "UTG Open",        file: "data-utg.js" },
        { id: "MP",           name: "MP Open",         file: "data-mp.js" },
        { id: "CO",           name: "CO Open",         file: "data-co.js" },
        { id: "BTN",          name: "BTN Open",        file: "data-btn.js" },
        { id: "SB",           name: "SB Open",         file: "data-sb.js" },
        
        // 💡 未來想增加新範圍，直接在下面加一行即可：
		{ id: "MP_3B_UTG",    	name: "MP 3Bet vs UTG Open",  file: "data-mp-3b-utg.js" },
        { id: "MP_CALL_UTG",    name: "MP Call vs UTG Open",  file: "data-mp-call-utg.js" },
		
		{ id: "CO_3B_UTG",    	name: "CO 3Bet vs UTG Open",  file: "data-co-3b-utg.js" },
        { id: "CO_CALL_UTG",    name: "CO Call vs UTG Open",  file: "data-co-call-utg.js" },
		{ id: "CO_3B_MP",    	name: "CO 3Bet vs MP Open",  file: "data-co-3b-mp.js" },
        { id: "CO_CALL_MP",    	name: "CO Call vs MP Open",  file: "data-co-call-mp.js" },		
        
        { id: "BTN_3B_UTG",    	name: "BTN 3Bet vs UTG Open",  file: "data-btn-3b-utg.js" },
        { id: "BTN_CALL_UTG",   name: "BTN Call vs UTG Open",  file: "data-btn-call-utg.js" },
		{ id: "BTN_3B_MP",    	name: "BTN 3Bet vs MP Open",  file: "data-btn-3b-mp.js" },
        { id: "BTN_CALL_MP",    name: "BTN Call vs MP Open",  file: "data-btn-call-mp.js" },
        { id: "BTN_3B_CO",    	name: "BTN 3Bet vs CO Open",  file: "data-btn-3b-co.js" },
        { id: "BTN_CALL_CO",    name: "BTN Call vs CO Open",  file: "data-btn-call-co.js" },
		
		{ id: "SB_3B_UTG",    	name: "SB 3Bet vs UTG Open",  file: "data-sb-3b-utg.js" },
        { id: "SB_CALL_UTG",    name: "SB Call vs UTG Open",  file: "data-sb-call-utg.js" },
		{ id: "SB_3B_MP",    	name: "SB 3Bet vs MP Open",  file: "data-sb-3b-mp.js" },
        { id: "SB_CALL_MP",    	name: "SB Call vs MP Open",  file: "data-sb-call-mp.js" },
		{ id: "SB_3B_CO",    	name: "SB 3Bet vs CO Open",  file: "data-sb-3b-co.js" },
        { id: "SB_CALL_CO",    	name: "SB Call vs CO Open",  file: "data-sb-call-co.js" },
        { id: "SB_3B_BTN",    	name: "SB 3Bet vs BTN Open",  file: "data-sb-3b-btn.js" },
        { id: "SB_CALL_BTN",    name: "SB Call vs BTN Open",  file: "data-sb-call-btn.js" },
		
		{ id: "BB_3B_UTG",    	name: "BB 3Bet vs UTG Open",  file: "data-bb-3b-utg.js" },
        { id: "BB_CALL_UTG",    name: "BB Call vs UTG Open",  file: "data-bb-call-utg.js" },
		{ id: "BB_3B_MP",    	name: "BB 3Bet vs MP Open",  file: "data-bb-3b-mp.js" },
        { id: "BB_CALL_MP",    	name: "BB Call vs MP Open",  file: "data-bb-call-mp.js" },
		{ id: "BB_3B_CO",    	name: "BB 3Bet vs CO Open",  file: "data-bb-3b-co.js" },
        { id: "BB_CALL_CO",    	name: "BB Call vs CO Open",  file: "data-bb-call-co.js" },
        { id: "BB_3B_BTN",    	name: "BB 3Bet vs BTN Open",  file: "data-bb-3b-btn.js" },
        { id: "BB_CALL_BTN",    name: "BB Call vs BTN Open",  file: "data-bb-call-btn.js" },
        { id: "BB_3B_SB",  		name: "BB 3Bet vs SB Open",   file: "data-bb-3b-sb.js" },
        { id: "BB_CALL_SB",  	name: "BB Call vs SB Open",   file: "data-bb-call-sb.js" },
		
        { id: "UTG_4B_BTN",  	name: "UTG 4Bet vs BTN 3Bet",   file: "data-utg-4b-btn.js" },
        { id: "UTG_CALL_BTN_3B",  	name: "UTG Call vs BTN 3Bet",   file: "data-utg-call-btn-3b.js" }
    ]
};