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
				
		{ id: "UTG_4B_MP",  	name: "UTG 4Bet vs MP 3Bet",   file: "data-utg-4b-mp.js" },
        { id: "UTG_CALL_MP_3B",  	name: "UTG Call vs MP 3Bet",   file: "data-utg-call-mp-3b.js" },
        { id: "UTG_4B_BTN",  	name: "UTG 4Bet vs BTN 3Bet",   file: "data-utg-4b-btn.js" },
        { id: "UTG_CALL_BTN_3B",  	name: "UTG Call vs BTN 3Bet",   file: "data-utg-call-btn-3b.js" },
		{ id: "UTG_4B_SB",  	name: "UTG 4Bet vs SB 3Bet",   file: "data-utg-4b-sb.js" },
		{ id: "UTG_CALL_SB_3B",  	name: "UTG Call vs SB 3Bet",   file: "data-utg-call-sb-3b.js" },
		{ id: "UTG_4B_BB",  	name: "UTG 4Bet vs BB 3Bet",   file: "data-utg-4b-bb.js" },
		{ id: "UTG_CALL_BB_3B",  	name: "UTG Call vs BB 3Bet",   file: "data-utg-call-bb-3b.js" },
		
		{ id: "CO_4B_BTN",  	name: "CO 4Bet vs BTN 3Bet",   file: "data-co-4b-btn.js" },
		{ id: "CO_CALL_BTN_3B",  	name: "CO Call vs BTN 3Bet",   file: "data-co-call-btn-3b.js" },
		{ id: "CO_4B_SB",  	name: "CO 4Bet vs SB 3Bet",   file: "data-co-4b-sb.js" },
		{ id: "CO_CALL_SB_3B",  	name: "CO Call vs SB 3Bet",   file: "data-co-call-sb-3b.js" },
		{ id: "CO_4B_BB",  	name: "CO 4Bet vs BB 3Bet",   file: "data-co-4b-bb.js" },
		{ id: "CO_CALL_BB_3B",  	name: "CO Call vs BB 3Bet",   file: "data-co-call-bb-3b.js" },
		
		{ id: "BTN_4B_SB",  	name: "BTN 4Bet vs SB 3Bet",   file: "data-btn-4b-sb.js" },
		{ id: "BTN_CALL_SB_3B",  	name: "BTN Call vs SB 3Bet",   file: "data-btn-call-sb-3b.js" },
		{ id: "BTN_4B_BB",  	name: "BTN 4Bet vs BB 3Bet",   file: "data-btn-4b-bb.js" },
		{ id: "BTN_CALL_BB_3B",  	name: "BTN Call vs BB 3Bet",   file: "data-btn-call-bb-3b.js" },
		
		{ id: "BTN_CALL_UTG_MP",  	name: "BTN Call vs UTG Open MP Call",   file: "data-btn-call-utg-mp.js" },
		{ id: "BTN_3B_UTG_MP",  	name: "BTN 3Bet Squeeze vs UTG Open MP Call",   file: "data-btn-3b-utg-mp.js" },
		
		{ id: "SB_CALL_UTG_MP",  	name: "SB Call vs UTG Open MP Call",   file: "data-sb-call-utg-mp.js" },
		{ id: "SB_3B_UTG_MP",  	name: "SB 3Bet Squeeze vs UTG Open MP Call",   file: "data-sb-3b-utg-mp.js" },
		{ id: "SB_CALL_UTG_BTN",  	name: "SB Call vs UTG Open BTN Call",   file: "data-sb-call-utg-btn.js" },
		{ id: "SB_3B_UTG_BTN",  	name: "SB 3Bet Squeeze vs UTG Open BTN Call",   file: "data-sb-3b-utg-btn.js" },
		{ id: "SB_CALL_CO_BTN",  	name: "SB Call vs CO Open BTN Call",   file: "data-sb-call-co-btn.js" },
		{ id: "SB_3B_CO_BTN",  	name: "SB 3Bet Squeeze vs CO Open BTN Call",   file: "data-sb-3b-co-btn.js" },
		
		{ id: "BB_CALL_UTG_BTN",  	name: "BB Call vs UTG Open BTN call",   file: "data-bb-call-utg-btn.js" },
		{ id: "BB_3B_UTG_BTN",  	name: "BB 3Bet Squeeze vs UTG Open BTN call",   file: "data-bb-3b-utg-btn.js" },
		{ id: "BB_CALL_CO_BTN",  	name: "BB Call vs CO Open BTN call",   file: "data-bb-call-co-btn.js" },
		{ id: "BB_3B_CO_BTN",  	name: "BB 3Bet Squeeze vs CO Open BTN call",   file: "data-bb-3b-co-btn.js" },
		{ id: "BB_CALL_BTN_SB",  	name: "BB Call vs BTN Open SB call",   file: "data-bb-call-btn-sb.js" },
		{ id: "BB_3B_BTN_SB",  	name: "BB 3Bet Squeeze vs BTN Open SB call",   file: "data-bb-3b-btn-sb.js" },
		
    ]
};