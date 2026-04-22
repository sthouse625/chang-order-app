import { useState, useEffect, useRef } from "react";

/* ════════════════════════════════════════════════════════
   INITIAL DATA
════════════════════════════════════════════════════════ */
const INITIAL_OPTIONS = {
  body_shape: {
    label: "바디 형태",
    icon: "◈",
    items: [
      { id: "dreadnought", name: "드레드노트", desc: "풍부하고 강한 저음", price: 0 },
      { id: "000", name: "000 (트리플 오)", desc: "균형잡힌 중음역대", price: 0 },
      { id: "om", name: "OM (오케스트라)", desc: "섬세한 핑거피킹", price: 30000 },
      { id: "jumbo", name: "점보", desc: "최대 볼륨·저음", price: 50000 },
      { id: "parlor", name: "팔러", desc: "컴팩트·빈티지 톤", price: 20000 },
    ],
  },
  top_wood: {
    label: "탑 목재",
    icon: "▣",
    items: [
      { id: "sitka", name: "시트카 스프루스", desc: "밝고 투명한 클래식 톤", price: 0 },
      { id: "engelmann", name: "엥겔만 스프루스", desc: "섬세하고 부드러운 응답", price: 80000 },
      { id: "cedar", name: "웨스턴 레드 시더", desc: "따뜻하고 빠른 브레이크인", price: 60000 },
      { id: "adirondack", name: "아디론닥 스프루스", desc: "강력한 다이나믹 레인지", price: 250000 },
      { id: "mahogany_top", name: "마호가니 탑", desc: "미드 포워드·빈티지", price: 120000 },
    ],
  },
  back_side: {
    label: "백·사이드 목재",
    icon: "◧",
    items: [
      { id: "mahogany", name: "마호가니", desc: "따뜻하고 포커스된 미드", price: 0 },
      { id: "rosewood", name: "인디안 로즈우드", desc: "깊고 복잡한 오버톤", price: 150000 },
      { id: "maple_bs", name: "하드 메이플", desc: "선명하고 밝은 투사력", price: 130000 },
      { id: "walnut", name: "아메리칸 월넛", desc: "로즈우드와 마호가니 사이", price: 100000 },
      { id: "koa", name: "코아", desc: "하와이안 빈티지 미학", price: 320000 },
    ],
  },
  neck_wood: {
    label: "넥 목재",
    icon: "▬",
    items: [
      { id: "mahogany_neck", name: "마호가니", desc: "따뜻하고 안정적", price: 0 },
      { id: "maple_neck", name: "메이플", desc: "밝고 선명한 어택", price: 40000 },
      { id: "cedar_neck", name: "시더", desc: "가볍고 빠른 응답", price: 60000 },
    ],
  },
  fretboard: {
    label: "지판 목재",
    icon: "▤",
    items: [
      { id: "ebony", name: "에보니", desc: "빠르고 매끄러운 연주감", price: 80000 },
      { id: "rosewood_fb", name: "로즈우드", desc: "따뜻한 클래식 필링", price: 0 },
      { id: "maple_fb", name: "로스티드 메이플", desc: "밝고 선명한 응답", price: 50000 },
      { id: "pau_ferro", name: "파우페로", desc: "로즈우드에 가까운 대안", price: 30000 },
    ],
  },
  bracing: {
    label: "브레이싱 패턴",
    icon: "✦",
    items: [
      { id: "x_brace", name: "X-브레이싱", desc: "스탠다드·강건한 구조", price: 0 },
      { id: "scalloped", name: "스캘롭드 X-브레이싱", desc: "더 열린 진동·풍부한 톤", price: 120000 },
      { id: "ladder", name: "래더 브레이싱", desc: "오픈·빈티지 레조넌스", price: 0 },
      { id: "fan", name: "팬 브레이싱", desc: "클래시컬·섬세한 다이나믹", price: 80000 },
    ],
  },
  nut_saddle: {
    label: "너트·새들 소재",
    icon: "◉",
    items: [
      { id: "bone", name: "본 (뼈)", desc: "자연스러운 지속음과 톤", price: 0 },
      { id: "fossilized", name: "화석화 매머드 아이보리", desc: "희귀·프리미엄 리조넌스", price: 180000 },
      { id: "tusq", name: "TUSQ", desc: "일관된 톤 전달력", price: 20000 },
    ],
  },
  finish: {
    label: "피니쉬",
    icon: "◐",
    items: [
      { id: "gloss", name: "글로시 래커", desc: "클래식 광택 마감", price: 0 },
      { id: "satin", name: "새틴 피니쉬", desc: "자연스러운 오픈 포어", price: 30000 },
      { id: "oil", name: "오일 피니쉬", desc: "원목 질감 그대로", price: 50000 },
      { id: "nitro", name: "니트로 래커", desc: "빈티지 에이징 허용", price: 200000 },
    ],
  },
  tuner: {
    label: "줄감개 (튜너)",
    icon: "⊛",
    items: [
      { id: "grover", name: "그로버 로토매틱", desc: "신뢰할 수 있는 스탠다드", price: 0 },
      { id: "waverly", name: "웨이버리 웨이버", desc: "전통적인 오픈백 스타일", price: 150000 },
      { id: "gotoh", name: "고토 510", desc: "고정밀 일제 튜너", price: 80000 },
      { id: "sperzel", name: "스펄젤 트리믹스", desc: "스트링락 기능 내장", price: 70000 },
    ],
  },
};

const BASE_PRICE = 1200000;
const ADMIN_PW = "luthier2024";

const fmt = (n) => n.toLocaleString("ko-KR") + "원";
const newId = () => "AG-" + Date.now().toString(36).toUpperCase().slice(-6);

const STATUS_COLORS = {
  접수: "#C8956C",
  제작중: "#7A9E7E",
  완성: "#6B8CAE",
  배송중: "#A67BA6",
  완료: "#888",
};

/* ════════════════════════════════════════════════════════
   STORAGE HELPERS (persist across tab reloads)
════════════════════════════════════════════════════════ */
function useLocalState(key, init) {
  const [val, setVal] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : init;
    } catch { return init; }
  });
  const set = (v) => {
    const next = typeof v === "function" ? v(val) : v;
    setVal(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  };
  return [val, set];
}

/* ════════════════════════════════════════════════════════
   ROOT APP
════════════════════════════════════════════════════════ */
export default function App() {
  const [tab, setTab] = useState("order");
  const [options, setOptions] = useLocalState("ag_options", INITIAL_OPTIONS);
  const [orders, setOrders] = useLocalState("ag_orders", []);
  const [adminAuth, setAdminAuth] = useState(false);
  const [pwInput, setPwInput] = useState("");
  const [pwErr, setPwErr] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const pendingCount = orders.filter((o) => o.status === "접수").length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Noto+Serif+KR:wght@300;400;500;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --cream: #F5EFE3;
          --parchment: #EDE3D0;
          --warm-tan: #C8A97A;
          --wood-dark: #6B4C2A;
          --wood-mid: #8B6340;
          --wood-light: #B5845A;
          --ink: #2A1F14;
          --ink-muted: #6B5A47;
          --gold: #C8956C;
          --sage: #7A9E7E;
          --steel: #6B8CAE;
          --shadow: rgba(42,31,20,0.15);
        }
        html, body { background: var(--cream); font-family: 'Noto Serif KR', serif; color: var(--ink); min-height: 100vh; }
        button { cursor: pointer; font-family: inherit; }
        input, textarea, select { font-family: inherit; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: var(--parchment); }
        ::-webkit-scrollbar-thumb { background: var(--warm-tan); border-radius: 3px; }
        .fade-in { animation: fadeIn .4s ease both; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:none; } }
        .slide-up { animation: slideUp .35s cubic-bezier(.4,0,.2,1) both; }
        @keyframes slideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:none; } }
      `}</style>

      {/* Wood grain header */}
      <header style={{
        background: `linear-gradient(135deg, var(--wood-dark) 0%, var(--wood-mid) 40%, var(--wood-light) 70%, var(--wood-mid) 100%)`,
        padding: "0 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        boxShadow: "0 4px 24px rgba(42,31,20,0.35)",
        position: "sticky", top: 0, zIndex: 100,
        backgroundSize: "200% 200%",
        borderBottom: "2px solid var(--warm-tan)",
      }}>
        <div style={{ padding: "18px 0" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#F5EFE3", letterSpacing: 3, fontWeight: 700 }}>
            LUTHIER'S GUILD
          </div>
          <div style={{ fontSize: 10, color: "rgba(245,239,227,0.6)", letterSpacing: 5, marginTop: 2, textTransform: "uppercase" }}>
            커스텀 통기타 제작소
          </div>
        </div>

        <nav style={{ display: "flex", gap: 4 }}>
          {[
            { key: "order", label: "주문하기" },
            { key: "craftsman", label: "제작 현황", badge: pendingCount },
            { key: "admin", label: "관리자" },
          ].map(({ key, label, badge }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                background: tab === key ? "rgba(245,239,227,0.18)" : "transparent",
                border: tab === key ? "1px solid rgba(245,239,227,0.35)" : "1px solid transparent",
                color: tab === key ? "#F5EFE3" : "rgba(245,239,227,0.55)",
                padding: "8px 20px",
                borderRadius: 4,
                fontSize: 13,
                letterSpacing: 1,
                position: "relative",
                transition: "all .2s",
              }}
            >
              {label}
              {badge > 0 && (
                <span style={{
                  position: "absolute", top: 2, right: 2,
                  background: "#C0392B", color: "#fff",
                  fontSize: 9, width: 16, height: 16,
                  borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700,
                }}>{badge}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 32, left: "50%", transform: "translateX(-50%)",
          background: toast.type === "ok" ? var_wood_dark_hex() : "#8B2020",
          color: "#F5EFE3", padding: "12px 28px", borderRadius: 6,
          boxShadow: "0 8px 32px rgba(0,0,0,0.25)", fontSize: 14,
          zIndex: 999, animation: "fadeIn .3s ease",
          border: "1px solid rgba(200,169,122,0.4)",
        }}>
          {toast.msg}
        </div>
      )}

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 80px" }}>
        {tab === "order" && (
          <OrderPage
            options={options}
            onSubmit={(o) => {
              setOrders((prev) => [o, ...prev]);
              showToast("✓ 주문이 접수되었습니다.");
            }}
          />
        )}
        {tab === "craftsman" && (
          <CraftsmanPage orders={orders} setOrders={setOrders} options={options} showToast={showToast} />
        )}
        {tab === "admin" && (
          <AdminPage
            options={options}
            setOptions={setOptions}
            orders={orders}
            auth={adminAuth}
            pw={pwInput}
            setPw={setPwInput}
            err={pwErr}
            onLogin={() => {
              if (pwInput === ADMIN_PW) { setAdminAuth(true); setPwErr(""); }
              else setPwErr("비밀번호가 올바르지 않습니다.");
            }}
            onLogout={() => { setAdminAuth(false); setPwInput(""); }}
            showToast={showToast}
          />
        )}
      </main>
    </>
  );
}

function var_wood_dark_hex() { return "#6B4C2A"; }

/* ════════════════════════════════════════════════════════
   ORDER PAGE
════════════════════════════════════════════════════════ */
function OrderPage({ options, onSubmit }) {
  const defaultSelections = () =>
    Object.fromEntries(Object.entries(options).map(([k, cat]) => [k, cat.items[0]?.id ?? ""]));

  const [sel, setSel] = useState(defaultSelections);
  const [step, setStep] = useState(0);
  const [customer, setCustomer] = useState({ name: "", phone: "", email: "", memo: "" });
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [errors, setErrors] = useState({});

  const catKeys = Object.keys(options);
  const totalSteps = catKeys.length + 1; // +1 for customer info

  const calcPrice = () => {
    let total = BASE_PRICE;
    catKeys.forEach((k) => {
      const cat = options[k];
      const item = cat.items.find((i) => i.id === sel[k]);
      if (item) total += item.price;
    });
    return total;
  };

  const currentCategory = catKeys[step];
  const isLastOptionStep = step === catKeys.length - 1;
  const isCustomerStep = step === catKeys.length;

  const validate = () => {
    const e = {};
    if (!customer.name.trim()) e.name = "성함을 입력해주세요.";
    if (!customer.phone.trim()) e.phone = "연락처를 입력해주세요.";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const id = newId();
    const selections = {};
    catKeys.forEach((k) => {
      const cat = options[k];
      const item = cat.items.find((i) => i.id === sel[k]);
      selections[k] = { label: cat.label, name: item?.name ?? "", price: item?.price ?? 0 };
    });
    onSubmit({ id, customer, selections, total: calcPrice(), status: "접수", date: new Date().toISOString(), memo: customer.memo });
    setOrderId(id);
    setSubmitted(true);
  };

  if (submitted) return <OrderSuccess orderId={orderId} total={calcPrice()} onNew={() => { setSel(defaultSelections()); setStep(0); setCustomer({ name:"",phone:"",email:"",memo:"" }); setSubmitted(false); }} />;

  return (
    <div className="fade-in">
      {/* Hero */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, fontWeight: 700, color: "var(--wood-dark)", lineHeight: 1.2 }}>
          나만의 통기타를<br /><em style={{ fontStyle: "italic", color: "var(--wood-light)" }}>설계하세요</em>
        </div>
        <p style={{ color: "var(--ink-muted)", marginTop: 14, fontSize: 14, letterSpacing: 1 }}>
          모든 부품을 직접 선택하여 세상에 하나뿐인 악기를 제작합니다
        </p>
        <div style={{ width: 48, height: 2, background: "var(--warm-tan)", margin: "20px auto 0" }} />
      </div>

      {/* Progress bar */}
      <ProgressBar step={step} total={totalSteps} catKeys={catKeys} options={options} isCustomerStep={isCustomerStep} />

      {/* Step content */}
      <div className="slide-up" key={step} style={{
        background: "#fff",
        border: "1px solid var(--parchment)",
        borderRadius: 12,
        padding: "40px",
        boxShadow: "0 4px 32px var(--shadow)",
        marginTop: 32,
        marginBottom: 24,
      }}>
        {!isCustomerStep ? (
          <CategoryStep
            catKey={currentCategory}
            cat={options[currentCategory]}
            selected={sel[currentCategory]}
            onSelect={(id) => setSel({ ...sel, [currentCategory]: id })}
          />
        ) : (
          <CustomerStep customer={customer} setCustomer={setCustomer} errors={errors} setErrors={setErrors} />
        )}
      </div>

      {/* Price summary */}
      <PriceSummary total={calcPrice()} />

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
        <button
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          style={step === 0 ? styles.btnDisabled : styles.btnSecondary}
        >
          ← 이전
        </button>
        {!isCustomerStep ? (
          <button onClick={() => setStep(step + 1)} style={styles.btnPrimary}>
            다음 →
          </button>
        ) : (
          <button onClick={handleSubmit} style={{ ...styles.btnPrimary, background: "var(--wood-dark)", fontSize: 15, padding: "12px 36px" }}>
            주문 접수하기
          </button>
        )}
      </div>
    </div>
  );
}

function ProgressBar({ step, total, catKeys, options, isCustomerStep }) {
  return (
    <div style={{ display: "flex", gap: 0, overflowX: "auto", paddingBottom: 4 }}>
      {catKeys.map((k, i) => {
        const done = i < step;
        const active = i === step && !isCustomerStep;
        return (
          <div key={k} style={{ flex: 1, minWidth: 0, textAlign: "center", position: "relative" }}>
            <div style={{
              height: 3,
              background: done || active ? "var(--warm-tan)" : "var(--parchment)",
              transition: "background .3s",
            }} />
            <div style={{
              fontSize: 9, marginTop: 4, color: active ? "var(--wood-dark)" : done ? "var(--warm-tan)" : "var(--ink-muted)",
              fontWeight: active ? 700 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              padding: "0 2px",
            }}>
              {options[k].label}
            </div>
          </div>
        );
      })}
      <div style={{ flex: 1, minWidth: 0, textAlign: "center" }}>
        <div style={{ height: 3, background: isCustomerStep ? "var(--warm-tan)" : "var(--parchment)", transition: "background .3s" }} />
        <div style={{ fontSize: 9, marginTop: 4, color: isCustomerStep ? "var(--wood-dark)" : "var(--ink-muted)", fontWeight: isCustomerStep ? 700 : 400 }}>
          고객 정보
        </div>
      </div>
    </div>
  );
}

function CategoryStep({ catKey, cat, selected, onSelect }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: "var(--wood-dark)", marginBottom: 6 }}>
        {cat.icon} {cat.label}
      </h2>
      <p style={{ color: "var(--ink-muted)", fontSize: 13, marginBottom: 28 }}>원하시는 옵션을 선택해주세요.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
        {cat.items.map((item) => {
          const active = selected === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              style={{
                border: active ? "2px solid var(--wood-mid)" : "2px solid var(--parchment)",
                borderRadius: 10,
                padding: "20px 18px",
                background: active ? "rgba(107,76,42,0.06)" : "#fff",
                textAlign: "left",
                transition: "all .2s",
                boxShadow: active ? "0 4px 16px rgba(107,76,42,0.12)" : "none",
                transform: active ? "translateY(-2px)" : "none",
              }}
            >
              <div style={{ fontWeight: 600, fontSize: 15, color: active ? "var(--wood-dark)" : "var(--ink)", marginBottom: 4 }}>
                {item.name}
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 10, lineHeight: 1.4 }}>{item.desc}</div>
              <div style={{
                fontSize: 12, fontWeight: 600,
                color: item.price === 0 ? "var(--sage)" : "var(--gold)",
                background: item.price === 0 ? "rgba(122,158,126,0.1)" : "rgba(200,149,108,0.1)",
                display: "inline-block", padding: "3px 10px", borderRadius: 20,
              }}>
                {item.price === 0 ? "기본 포함" : `+${fmt(item.price)}`}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CustomerStep({ customer, setCustomer, errors, setErrors }) {
  const field = (label, key, type = "text", placeholder = "") => (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontSize: 12, color: "var(--ink-muted)", marginBottom: 6, letterSpacing: 1 }}>
        {label} {["name","phone"].includes(key) && <span style={{ color: "#C0392B" }}>*</span>}
      </label>
      <input
        type={type}
        value={customer[key]}
        placeholder={placeholder}
        onChange={(e) => { setCustomer({ ...customer, [key]: e.target.value }); setErrors({ ...errors, [key]: "" }); }}
        style={{
          width: "100%", padding: "12px 16px",
          border: errors[key] ? "1.5px solid #C0392B" : "1.5px solid var(--parchment)",
          borderRadius: 8, fontSize: 14, background: "#fdfcfa",
          outline: "none", transition: "border .2s",
          color: "var(--ink)",
        }}
      />
      {errors[key] && <div style={{ color: "#C0392B", fontSize: 11, marginTop: 4 }}>{errors[key]}</div>}
    </div>
  );

  return (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: "var(--wood-dark)", marginBottom: 6 }}>
        ✦ 고객 정보
      </h2>
      <p style={{ color: "var(--ink-muted)", fontSize: 13, marginBottom: 28 }}>연락 가능한 정보를 입력해주세요.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
        <div>{field("성함", "name", "text", "홍길동")}</div>
        <div>{field("연락처", "phone", "tel", "010-0000-0000")}</div>
        <div style={{ gridColumn: "1/-1" }}>{field("이메일 (선택)", "email", "email", "example@email.com")}</div>
      </div>
      <div>
        <label style={{ display: "block", fontSize: 12, color: "var(--ink-muted)", marginBottom: 6, letterSpacing: 1 }}>
          추가 요청사항 (선택)
        </label>
        <textarea
          value={customer.memo}
          onChange={(e) => setCustomer({ ...customer, memo: e.target.value })}
          placeholder="특별 요청사항이나 참고 사항을 자유롭게 적어주세요."
          rows={4}
          style={{
            width: "100%", padding: "12px 16px",
            border: "1.5px solid var(--parchment)",
            borderRadius: 8, fontSize: 13, background: "#fdfcfa",
            outline: "none", resize: "vertical", color: "var(--ink)", lineHeight: 1.6,
          }}
        />
      </div>
    </div>
  );
}

function PriceSummary({ total }) {
  return (
    <div style={{
      background: "var(--wood-dark)",
      color: "var(--cream)",
      borderRadius: 8,
      padding: "16px 28px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <span style={{ fontSize: 12, letterSpacing: 2, opacity: 0.7 }}>현재 예상 금액</span>
      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--warm-tan)", fontWeight: 700 }}>
        {fmt(total)}
      </span>
    </div>
  );
}

function OrderSuccess({ orderId, total, onNew }) {
  return (
    <div className="fade-in" style={{ textAlign: "center", padding: "80px 24px" }}>
      <div style={{ fontSize: 56, marginBottom: 24 }}>🎸</div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: "var(--wood-dark)", marginBottom: 8 }}>
        주문이 접수되었습니다
      </div>
      <p style={{ color: "var(--ink-muted)", fontSize: 14, marginBottom: 32 }}>
        장인이 곧 주문 내용을 확인하고 연락드립니다.
      </p>
      <div style={{
        display: "inline-block",
        background: "var(--parchment)", borderRadius: 8,
        padding: "20px 40px", marginBottom: 40,
      }}>
        <div style={{ fontSize: 11, color: "var(--ink-muted)", letterSpacing: 2, marginBottom: 6 }}>주문 번호</div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "var(--wood-dark)", fontWeight: 700 }}>
          {orderId}
        </div>
        <div style={{ marginTop: 8, fontSize: 13, color: "var(--wood-mid)" }}>총 금액: {fmt(total)}</div>
      </div>
      <div>
        <button onClick={onNew} style={styles.btnPrimary}>새 주문 작성하기</button>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════
   CRAFTSMAN PAGE
════════════════════════════════════════════════════════ */
function CraftsmanPage({ orders, setOrders, options, showToast }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("전체");

  const statuses = ["전체", "접수", "제작중", "완성", "배송중", "완료"];

  const filtered = filter === "전체" ? orders : orders.filter((o) => o.status === filter);

  const updateStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
    if (selected?.id === id) setSelected({ ...selected, status });
    showToast(`상태가 '${status}'(으)로 변경되었습니다.`);
  };

  const getOptionName = (catKey, optId) => {
    const cat = options[catKey];
    if (!cat) return optId;
    return cat.items.find((i) => i.id === optId)?.name ?? optId;
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: "var(--wood-dark)" }}>
          제작 주문 현황
        </div>
        <p style={{ color: "var(--ink-muted)", fontSize: 13, marginTop: 6 }}>
          총 {orders.length}건 · 접수 {orders.filter((o) => o.status === "접수").length}건 대기중
        </p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              padding: "6px 16px", borderRadius: 20, fontSize: 12,
              border: filter === s ? "none" : "1.5px solid var(--parchment)",
              background: filter === s ? "var(--wood-dark)" : "transparent",
              color: filter === s ? "#fff" : "var(--ink-muted)",
              fontWeight: filter === s ? 600 : 400,
              transition: "all .2s",
            }}
          >
            {s}
            {s !== "전체" && (
              <span style={{ marginLeft: 6, opacity: 0.7 }}>
                {orders.filter((o) => o.status === s).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--ink-muted)" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
          <div>해당하는 주문이 없습니다.</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1fr" : "1fr", gap: 16 }}>
          {/* Order list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                active={selected?.id === order.id}
                onClick={() => setSelected(selected?.id === order.id ? null : order)}
                updateStatus={updateStatus}
              />
            ))}
          </div>

          {/* Detail panel */}
          {selected && (
            <div className="slide-up" style={{
              background: "#fff",
              border: "1px solid var(--parchment)",
              borderRadius: 12,
              padding: "28px",
              boxShadow: "0 4px 24px var(--shadow)",
              alignSelf: "start",
              position: "sticky", top: 80,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--wood-dark)" }}>
                    {selected.id}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 2 }}>
                    {new Date(selected.date).toLocaleDateString("ko-KR", { year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit" })}
                  </div>
                </div>
                <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", fontSize: 18, color: "var(--ink-muted)", padding: 4 }}>✕</button>
              </div>

              {/* Status selector */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, color: "var(--ink-muted)", marginBottom: 8, letterSpacing: 1 }}>제작 상태 변경</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {["접수","제작중","완성","배송중","완료"].map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(selected.id, s)}
                      style={{
                        padding: "5px 12px", borderRadius: 20, fontSize: 11,
                        border: "1.5px solid " + (STATUS_COLORS[s] ?? "#888"),
                        background: selected.status === s ? (STATUS_COLORS[s] ?? "#888") : "transparent",
                        color: selected.status === s ? "#fff" : (STATUS_COLORS[s] ?? "#888"),
                        fontWeight: 600, transition: "all .2s",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <hr style={{ border: "none", borderTop: "1px solid var(--parchment)", marginBottom: 16 }} />

              {/* Customer info */}
              <SectionLabel>고객 정보</SectionLabel>
              <InfoRow label="성함" value={selected.customer.name} />
              <InfoRow label="연락처" value={selected.customer.phone} />
              {selected.customer.email && <InfoRow label="이메일" value={selected.customer.email} />}

              <hr style={{ border: "none", borderTop: "1px solid var(--parchment)", margin: "14px 0" }} />

              {/* Selections */}
              <SectionLabel>선택 사항</SectionLabel>
              {Object.entries(selected.selections).map(([k, v]) => (
                <InfoRow key={k} label={v.label} value={v.name} extra={v.price > 0 ? `+${fmt(v.price)}` : null} />
              ))}

              <hr style={{ border: "none", borderTop: "1px solid var(--parchment)", margin: "14px 0" }} />

              {selected.customer.memo && (
                <>
                  <SectionLabel>요청 사항</SectionLabel>
                  <div style={{ fontSize: 13, color: "var(--ink)", background: "var(--parchment)", padding: "10px 14px", borderRadius: 6, lineHeight: 1.6 }}>
                    {selected.customer.memo}
                  </div>
                  <hr style={{ border: "none", borderTop: "1px solid var(--parchment)", margin: "14px 0" }} />
                </>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>총 금액</span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--wood-dark)", fontWeight: 700 }}>
                  {fmt(selected.total)}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function OrderCard({ order, active, onClick, updateStatus }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: active ? "rgba(107,76,42,0.04)" : "#fff",
        border: active ? "1.5px solid var(--wood-mid)" : "1.5px solid var(--parchment)",
        borderRadius: 10, padding: "16px 20px",
        cursor: "pointer", transition: "all .2s",
        boxShadow: active ? "0 4px 16px var(--shadow)" : "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14, color: "var(--wood-dark)" }}>{order.id}</div>
          <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 2 }}>
            {order.customer.name} · {order.customer.phone}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <span style={{
            fontSize: 10, padding: "3px 10px", borderRadius: 20, fontWeight: 600,
            background: STATUS_COLORS[order.status] + "22",
            color: STATUS_COLORS[order.status],
            border: "1px solid " + STATUS_COLORS[order.status] + "44",
          }}>
            {order.status}
          </span>
          <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{fmt(order.total)}</span>
        </div>
      </div>
      <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 8 }}>
        {new Date(order.date).toLocaleDateString("ko-KR")}
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return <div style={{ fontSize: 10, letterSpacing: 2, color: "var(--warm-tan)", marginBottom: 8, textTransform: "uppercase", fontWeight: 700 }}>{children}</div>;
}

function InfoRow({ label, value, extra }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
      <span style={{ fontSize: 12, color: "var(--ink-muted)", flexShrink: 0, marginRight: 8 }}>{label}</span>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "var(--ink)", fontWeight: 500 }}>{value}</span>
        {extra && <span style={{ fontSize: 11, color: "var(--gold)" }}>{extra}</span>}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════
   ADMIN PAGE
════════════════════════════════════════════════════════ */
function AdminPage({ options, setOptions, orders, auth, pw, setPw, err, onLogin, onLogout, showToast }) {
  const [activeTab, setActiveTab] = useState(Object.keys(options)[0]);
  const [editing, setEditing] = useState(null); // { catKey, item } or { catKey, isNew }
  const [newCatName, setNewCatName] = useState("");
  const [newCatIcon, setNewCatIcon] = useState("◆");

  if (!auth) {
    return (
      <div className="fade-in" style={{ maxWidth: 400, margin: "80px auto", textAlign: "center" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: "var(--wood-dark)", marginBottom: 8 }}>
          관리자 로그인
        </div>
        <p style={{ color: "var(--ink-muted)", fontSize: 13, marginBottom: 32 }}>관리자 전용 페이지입니다.</p>
        <div style={{ background: "#fff", border: "1px solid var(--parchment)", borderRadius: 12, padding: "32px" }}>
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onLogin()}
            placeholder="비밀번호를 입력하세요"
            style={{
              width: "100%", padding: "12px 16px",
              border: "1.5px solid var(--parchment)", borderRadius: 8,
              fontSize: 14, marginBottom: 16, outline: "none",
            }}
          />
          {err && <div style={{ color: "#C0392B", fontSize: 12, marginBottom: 12 }}>{err}</div>}
          <button onClick={onLogin} style={{ ...styles.btnPrimary, width: "100%" }}>
            로그인
          </button>
          <p style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 16 }}>힌트: luthier2024</p>
        </div>
      </div>
    );
  }

  const saveItem = (catKey, item) => {
    setOptions((prev) => {
      const cat = prev[catKey];
      const idx = cat.items.findIndex((i) => i.id === item.id);
      const newItems = idx >= 0
        ? cat.items.map((it, i) => i === idx ? item : it)
        : [...cat.items, { ...item, id: "opt_" + Date.now() }];
      return { ...prev, [catKey]: { ...cat, items: newItems } };
    });
    setEditing(null);
    showToast("✓ 옵션이 저장되었습니다.");
  };

  const deleteItem = (catKey, itemId) => {
    setOptions((prev) => ({
      ...prev,
      [catKey]: { ...prev[catKey], items: prev[catKey].items.filter((i) => i.id !== itemId) },
    }));
    showToast("옵션이 삭제되었습니다.");
  };

  const addCategory = () => {
    if (!newCatName.trim()) return;
    const key = "cat_" + Date.now();
    setOptions((prev) => ({
      ...prev,
      [key]: { label: newCatName.trim(), icon: newCatIcon, items: [] },
    }));
    setNewCatName("");
    setActiveTab(key);
    showToast("✓ 카테고리가 추가되었습니다.");
  };

  const deleteCategory = (catKey) => {
    if (!window.confirm("이 카테고리를 삭제하시겠습니까?")) return;
    setOptions((prev) => {
      const next = { ...prev };
      delete next[catKey];
      return next;
    });
    const remaining = Object.keys(options).filter((k) => k !== catKey);
    setActiveTab(remaining[0] ?? "");
    showToast("카테고리가 삭제되었습니다.");
  };

  const catKeys = Object.keys(options);

  return (
    <div className="fade-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: "var(--wood-dark)" }}>관리자 패널</div>
          <p style={{ color: "var(--ink-muted)", fontSize: 13, marginTop: 6 }}>옵션 항목 및 가격을 관리합니다.</p>
        </div>
        <button
          onClick={onLogout}
          style={{ ...styles.btnSecondary, fontSize: 12, padding: "8px 16px" }}
        >
          로그아웃
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 32 }}>
        {[
          { label: "전체 주문", value: orders.length, color: "var(--wood-dark)" },
          { label: "접수 대기", value: orders.filter(o=>o.status==="접수").length, color: "var(--gold)" },
          { label: "제작중", value: orders.filter(o=>o.status==="제작중").length, color: "var(--sage)" },
          { label: "완료", value: orders.filter(o=>o.status==="완료").length, color: "var(--steel)" },
        ].map((stat) => (
          <div key={stat.label} style={{
            background: "#fff", border: "1px solid var(--parchment)",
            borderRadius: 10, padding: "16px 20px", textAlign: "center",
          }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: stat.color, fontWeight: 700 }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: "var(--ink-muted)", marginTop: 4 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid var(--parchment)", borderRadius: 12, overflow: "hidden" }}>
        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid var(--parchment)", overflowX: "auto" }}>
          {catKeys.map((k) => (
            <button
              key={k}
              onClick={() => setActiveTab(k)}
              style={{
                padding: "14px 20px", fontSize: 12, whiteSpace: "nowrap",
                border: "none", borderBottom: activeTab === k ? "2px solid var(--wood-dark)" : "2px solid transparent",
                background: "none", color: activeTab === k ? "var(--wood-dark)" : "var(--ink-muted)",
                fontWeight: activeTab === k ? 700 : 400, transition: "all .2s",
              }}
            >
              {options[k].icon} {options[k].label}
            </button>
          ))}
        </div>

        {/* Category content */}
        {activeTab && options[activeTab] && (
          <div style={{ padding: "28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, color: "var(--wood-dark)" }}>
                  {options[activeTab].icon} {options[activeTab].label}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 2 }}>
                  {options[activeTab].items.length}개 옵션
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => setEditing({ catKey: activeTab, item: { id: "", name: "", desc: "", price: 0 }, isNew: true })}
                  style={styles.btnPrimary}
                >
                  + 옵션 추가
                </button>
                <button
                  onClick={() => deleteCategory(activeTab)}
                  style={{ ...styles.btnSecondary, color: "#C0392B", borderColor: "#C0392B" }}
                >
                  카테고리 삭제
                </button>
              </div>
            </div>

            {/* Items table */}
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: "1.5px solid var(--parchment)" }}>
                    {["옵션명", "설명", "추가 금액", ""].map((h) => (
                      <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: 11, color: "var(--ink-muted)", letterSpacing: 1, fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {options[activeTab].items.map((item) => (
                    <tr key={item.id} style={{ borderBottom: "1px solid var(--parchment)" }}>
                      <td style={{ padding: "12px 12px", fontWeight: 600, color: "var(--ink)" }}>{item.name}</td>
                      <td style={{ padding: "12px 12px", color: "var(--ink-muted)" }}>{item.desc}</td>
                      <td style={{ padding: "12px 12px" }}>
                        <span style={{
                          fontSize: 11, padding: "3px 10px", borderRadius: 20,
                          background: item.price === 0 ? "rgba(122,158,126,0.1)" : "rgba(200,149,108,0.1)",
                          color: item.price === 0 ? "var(--sage)" : "var(--gold)",
                          fontWeight: 600,
                        }}>
                          {item.price === 0 ? "기본" : `+${fmt(item.price)}`}
                        </span>
                      </td>
                      <td style={{ padding: "12px 12px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button
                            onClick={() => setEditing({ catKey: activeTab, item: { ...item }, isNew: false })}
                            style={{ padding: "4px 12px", fontSize: 11, border: "1px solid var(--parchment)", borderRadius: 4, background: "none", color: "var(--ink-muted)", cursor: "pointer" }}
                          >
                            수정
                          </button>
                          <button
                            onClick={() => deleteItem(activeTab, item.id)}
                            style={{ padding: "4px 12px", fontSize: 11, border: "1px solid #fcc", borderRadius: 4, background: "none", color: "#C0392B", cursor: "pointer" }}
                          >
                            삭제
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add category */}
      <div style={{ background: "#fff", border: "1px solid var(--parchment)", borderRadius: 12, padding: "24px 28px", marginTop: 20 }}>
        <div style={{ fontWeight: 700, color: "var(--wood-dark)", marginBottom: 14 }}>새 카테고리 추가</div>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            value={newCatIcon}
            onChange={(e) => setNewCatIcon(e.target.value)}
            placeholder="아이콘"
            style={{ width: 60, padding: "10px 12px", border: "1.5px solid var(--parchment)", borderRadius: 8, fontSize: 14, textAlign: "center" }}
          />
          <input
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
            placeholder="카테고리 이름 (예: 픽가드 소재)"
            style={{ flex: 1, padding: "10px 16px", border: "1.5px solid var(--parchment)", borderRadius: 8, fontSize: 14 }}
          />
          <button onClick={addCategory} style={styles.btnPrimary}>추가</button>
        </div>
      </div>

      {/* Edit modal */}
      {editing && (
        <ItemEditModal
          catKey={editing.catKey}
          item={editing.item}
          isNew={editing.isNew}
          onSave={saveItem}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}

function ItemEditModal({ catKey, item, isNew, onSave, onClose }) {
  const [form, setForm] = useState({ ...item });

  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "rgba(42,31,20,0.5)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 200, backdropFilter: "blur(4px)",
    }}>
      <div className="slide-up" style={{
        background: "#fff",
        borderRadius: 14, padding: "36px",
        width: "100%", maxWidth: 460,
        boxShadow: "0 24px 64px rgba(42,31,20,0.3)",
      }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--wood-dark)", marginBottom: 24 }}>
          {isNew ? "새 옵션 추가" : "옵션 수정"}
        </div>

        {[
          { key: "name", label: "옵션명", placeholder: "예: 에보니" },
          { key: "desc", label: "설명", placeholder: "예: 빠르고 매끄러운 연주감" },
        ].map(({ key, label, placeholder }) => (
          <div key={key} style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 11, color: "var(--ink-muted)", marginBottom: 6, letterSpacing: 1 }}>{label}</label>
            <input
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              placeholder={placeholder}
              style={{ width: "100%", padding: "11px 14px", border: "1.5px solid var(--parchment)", borderRadius: 8, fontSize: 14, outline: "none" }}
            />
          </div>
        ))}

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontSize: 11, color: "var(--ink-muted)", marginBottom: 6, letterSpacing: 1 }}>추가 금액 (기본 포함 = 0)</label>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="number"
              min="0"
              step="10000"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: parseInt(e.target.value) || 0 })}
              style={{ flex: 1, padding: "11px 14px", border: "1.5px solid var(--parchment)", borderRadius: 8, fontSize: 14, outline: "none" }}
            />
            <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>원</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{ ...styles.btnSecondary, flex: 1 }}>취소</button>
          <button
            onClick={() => { if (form.name.trim()) onSave(catKey, form); }}
            style={{ ...styles.btnPrimary, flex: 2 }}
          >
            {isNew ? "추가하기" : "저장하기"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════
   SHARED STYLES
════════════════════════════════════════════════════════ */
const styles = {
  btnPrimary: {
    background: "var(--wood-mid)",
    color: "#F5EFE3",
    border: "none",
    borderRadius: 8,
    padding: "11px 28px",
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: 0.5,
    cursor: "pointer",
    transition: "background .2s",
    fontFamily: "'Noto Serif KR', serif",
  },
  btnSecondary: {
    background: "transparent",
    color: "var(--wood-mid)",
    border: "1.5px solid var(--wood-mid)",
    borderRadius: 8,
    padding: "11px 28px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all .2s",
    fontFamily: "'Noto Serif KR', serif",
  },
  btnDisabled: {
    background: "transparent",
    color: "var(--parchment)",
    border: "1.5px solid var(--parchment)",
    borderRadius: 8,
    padding: "11px 28px",
    fontSize: 13,
    cursor: "not-allowed",
    fontFamily: "'Noto Serif KR', serif",
  },
};
