"use client"
import { useState } from "react";

/* ── Types ──────────────────────────────────────────────────────────── */
type Step = "programme" | "personal" | "academic" | "education" | "referee";

interface FormData {
  admissionType: string; faculty: string; programme: string;
  title: string; titleOther: string; firstName: string; lastName: string; otherName: string;
  gender: string; street: string; street2: string; city: string; state: string; zip: string; country: string;
  dob: string; stateOfOrigin: string; lga: string; hometown: string; nationality: string; religion: string;
  phone: string; email: string; disability: string; hobbies: string;
  sponsorName: string; sponsorPhone: string;
  nextOfKinName: string; nextOfKinPhone: string; nextOfKinAddress: string; relationship: string;
  examType1: string; examNumber1: string; examYear1: string;
  oLevelResults1: { subject: string; grade: string }[];
  examType2: string; examNumber2: string; examYear2: string;
  oLevelResults2: { subject: string; grade: string }[];
  prevEducation: { institution: string; course: string; cgpa: string; cert: string; certClass: string; gradYear: string }[];
  referees: { name: string; phone: string; email: string }[];
  heardFrom: string; heardOther: string; recommend: string; agreeInfo: boolean;
}

/* ── Programme Data ─────────────────────────────────────────────────── */
const PROGRAMMES: Record<string, Record<string, string[]>> = {
  "Master's": {
    Arts: ["M.A, English and Literary Studies"],
    LAW: ["Master of Laws (LL.M.)"],
    Education: [
      "M.Ed. English Language Education","M.Ed. Measurement and Evaluation",
      "M.Ed. Biology Education","M.Ed. Chemistry Education","M.Ed. Physics Education",
      "M.Ed. Computer Education","M.Ed. Mathematics Education","M.Ed. Curriculum Studies and Instruction",
    ],
    "Natural Sciences and Environment Studies": [
      "M.Sc. Agricultural Biotechnology","M.Sc. Industrial Biotechnology","M.Sc. Medical Biotechnology",
      "M.Sc. Environmental Biotechnology","M.Sc. Entrepreneurship Biotechnology",
      "M.Sc. Forensic Biotechnology and DNA Fingerprinting","M.Sc. Microbiology (Medical)",
      "M.Sc. Microbiology (Environmental)","M.Sc. Microbiology (Industrial)",
      "M.Sc. Space and Ionospheric Propagation Physics","M.Sc. Solid State Physics",
      "M.Sc. Radiation, Nuclear and Health Physics","M.Sc. Theoretical Physics",
      "M.Sc. Solar Energy Physics","M.Sc. Geophysics","M.Sc. Architecture",
    ],
    "Computing and Information Technology(FACIT)": ["M.Sc. Computer Science"],
    "Management and Social Science": [
      "M.Sc. Accounting","M.Sc. Banking and Finance","M.Sc. Management",
      "M.Sc. Operations Management","M.Sc. Public Administration","M.Sc. Economics",
      "M.Sc. Political Science","M.Sc. International Relations","M.Sc. Mass Communication",
      "M.Sc. Applied Social Psychology","M.Sc. Clinical Psychology (Community or Medical Track)",
      "M.Sc. Economics Psychology","M.Sc. Engineering Psychology","M.Sc. Forensic Psychology",
      "M.Sc. Media Psychology","M.Sc. Psychology of Religion (Pastoral or Religion Track)",
    ],
  },
  PGD: {
    Education: ["Postgraduate Diploma in Education"],
    "Natural Sciences and Environment Studies": ["PGD Biotechnology","PGD Microbiology","PGD Physics","PGD Architecture"],
    "Computing and Information Technology(FACIT)": ["PGD Computer Science"],
    "Management and Social Science": [
      "PGD Accounting","PGD Banking and Finance","PGD Management","PGD Public Administration",
      "PGD Economics","PGD Political Science","PGD International Relations",
      "PGD Mass Communication","PGD Psychology","Postgraduate Certificate in Psychology",
    ],
  },
  PhD: {
    Arts: ["Ph.D. English Language and Literary Studies"],
    Education: ["Ph.D. Measurement and Evaluation","Ph.D. Mathematics Education","Ph.D. Curriculum Studies and Instruction"],
    "Natural Sciences and Environment Studies": ["Ph.D. Microbiology"],
    "Management and Social Science": ["PhD. Accounting","Ph.D. Political Science"],
  },
};

const FACULTIES = ["Arts","Education","Natural Sciences and Environment Studies","Computing and Information Technology(FACIT)","Management and Social Science","LAW"];
const GRADES = ["A1","B2","B3","C4","C5","C6","D7","E8","F9"];

/* ── Reusable primitives ────────────────────────────────────────────── */
const Label = ({ children, required }: { children: React.ReactNode; required?: boolean }) => (
  <label className="block text-[11px] font-bold tracking-[0.15em] text-[#8B7355] uppercase mb-1.5 leading-none">
    {children}{required && <span className="text-red-500 ml-1">*</span>}
  </label>
);

const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    {...props}
    className={`w-full bg-[#FDFAF6] border border-[#D4C5A9] rounded px-3 py-2.5 text-sm text-[#2C2416] placeholder-[#C4B49A] focus:outline-none focus:border-[#8B6914] focus:ring-2 focus:ring-[#8B6914]/20 transition-all ${props.className ?? ""}`}
  />
);

const Select = ({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode }) => (
  <div className="relative">
    <select
      {...props}
      className={`w-full bg-[#FDFAF6] border border-[#D4C5A9] rounded px-3 py-2.5 pr-9 text-sm text-[#2C2416] focus:outline-none focus:border-[#8B6914] focus:ring-2 focus:ring-[#8B6914]/20 transition-all appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${props.className ?? ""}`}
    >
      {children}
    </select>
    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8B7355]">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
    </span>
  </div>
);

const Field = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`mb-4 ${className ?? ""}`}>{children}</div>
);

const Divider = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-3 my-6">
    <div className="flex-1 h-px bg-[#E8DECC]" />
    <span className="text-[10px] font-bold tracking-[0.2em] text-[#8B6914] uppercase whitespace-nowrap">{children}</span>
    <div className="flex-1 h-px bg-[#E8DECC]" />
  </div>
);

/* ── Step indicator ─────────────────────────────────────────────────── */
const STEPS: { key: Step; label: string; icon: string }[] = [
  { key: "programme", label: "Programme", icon: "🎓" },
  { key: "personal",  label: "Personal",  icon: "👤" },
  { key: "academic",  label: "Academic",  icon: "📋" },
  { key: "education", label: "Education", icon: "🏛️" },
  { key: "referee",   label: "Referee",   icon: "✅" },
];

const StepIndicator = ({ current }: { current: Step }) => {
  const idx = STEPS.findIndex(s => s.key === current);
  return (
    <div className="w-full mb-8">
      {/* Progress bar */}
      <div className="relative h-1 bg-[#EDE5D8] rounded-full mb-5">
        <div
          className="absolute left-0 top-0 h-1 bg-gradient-to-r from-[#8B6914] to-[#D4A853] rounded-full transition-all duration-500"
          style={{ width: `${(idx / (STEPS.length - 1)) * 100}%` }}
        />
      </div>
      {/* Steps row */}
      <div className="flex items-start justify-between">
        {STEPS.map((s, i) => (
          <div key={s.key} className="flex flex-col items-center gap-1 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 ${
              i < idx  ? "bg-[#8B6914] border-[#8B6914] text-white"
            : i === idx ? "bg-[#2C2416] border-[#2C2416] text-[#D4A853] shadow-lg shadow-[#2C2416]/20"
            : "bg-white border-[#D4C5A9] text-[#C4B49A]"
            }`}>
              {i < idx ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/></svg>
              ) : i + 1}
            </div>
            <span className={`text-[10px] font-semibold tracking-wider text-center leading-tight hidden sm:block ${
              i === idx ? "text-[#2C2416]" : i < idx ? "text-[#8B6914]" : "text-[#C4B49A]"
            }`}>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Section heading (within a step) ───────────────────────────────── */
const SectionHeading = ({ step, title, subtitle }: { step: number; title: string; subtitle: string }) => (
  <div className="mb-7">
    <div className="flex items-center gap-3 mb-1">
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#2C2416] flex items-center justify-center">
        <span className="text-[10px] font-bold text-[#D4A853]">{step}</span>
      </div>
      <h2 className="text-xl sm:text-2xl font-bold text-[#2C2416] leading-tight">{title}</h2>
    </div>
    <p className="text-sm text-[#8B7355] leading-relaxed ml-10">{subtitle}</p>
  </div>
);

/* ── Navigation buttons ─────────────────────────────────────────────── */
const NavRow = ({ onBack, onNext, nextLabel = "Continue", nextDisabled = false }: {
  onBack?: () => void; onNext: () => void; nextLabel?: string; nextDisabled?: boolean;
}) => (
  <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 mt-8 pt-6 border-t border-[#EDE5D8]">
    {onBack ? (
      <button onClick={onBack}
        className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs tracking-widest uppercase text-[#8B7355] border border-[#D4C5A9] px-6 py-3 rounded hover:border-[#8B6914] hover:text-[#8B6914] transition-all font-semibold">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
        Back
      </button>
    ) : <div />}
    <button onClick={onNext} disabled={nextDisabled}
      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#2C2416] text-[#D4A853] text-xs tracking-widest uppercase px-8 py-3 rounded hover:bg-[#8B6914] disabled:opacity-40 disabled:cursor-not-allowed transition-all font-bold shadow-sm">
      {nextLabel}
      {nextLabel !== "Submit Application" && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>}
    </button>
  </div>
);

/* ── Default state ──────────────────────────────────────────────────── */
const defaultForm = (): FormData => ({
  admissionType:"", faculty:"", programme:"",
  title:"", titleOther:"", firstName:"", lastName:"", otherName:"",
  gender:"", street:"", street2:"", city:"", state:"", zip:"", country:"",
  dob:"", stateOfOrigin:"", lga:"", hometown:"", nationality:"", religion:"",
  phone:"", email:"", disability:"", hobbies:"",
  sponsorName:"", sponsorPhone:"", nextOfKinName:"", nextOfKinPhone:"",
  nextOfKinAddress:"", relationship:"",
  examType1:"", examNumber1:"", examYear1:"",
  oLevelResults1: Array(9).fill(null).map(() => ({ subject:"", grade:"" })),
  examType2:"", examNumber2:"", examYear2:"",
  oLevelResults2: Array(9).fill(null).map(() => ({ subject:"", grade:"" })),
  prevEducation: Array(3).fill(null).map(() => ({ institution:"", course:"", cgpa:"", cert:"", certClass:"", gradYear:"" })),
  referees: Array(2).fill(null).map(() => ({ name:"", phone:"", email:"" })),
  heardFrom:"", heardOther:"", recommend:"", agreeInfo: false,
});

/* ══════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════════════ */
export default function GOUNIAdmissions() {
  const [step, setStep] = useState<Step>("programme");
  const [form, setForm] = useState<FormData>(defaultForm());
  const [submitted, setSubmitted] = useState(false);

  const set = (field: keyof FormData, value: unknown) =>
    setForm(f => ({ ...f, [field]: value }));

  const availableFaculties = form.admissionType
    ? Object.keys(PROGRAMMES[form.admissionType] ?? {})
    : FACULTIES;

  const availableProgrammes = form.admissionType && form.faculty
    ? PROGRAMMES[form.admissionType]?.[form.faculty] ?? []
    : [];

  const nav = (to: Step) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStep(to);
  };

  /* ── Success screen ─────────────────────────────────────────────── */
  if (submitted) return (
    <div className="min-h-screen bg-[#F5EFE4] flex items-center justify-center p-4"
      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      <div className="bg-white border border-[#D4C5A9] rounded-lg max-w-md w-full p-8 sm:p-12 text-center shadow-xl">
        <div className="w-20 h-20 rounded-full bg-[#8B6914]/10 border-4 border-[#8B6914]/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-[#8B6914]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-[#8B6914] text-xs tracking-[0.25em] uppercase font-semibold mb-2">Application Received</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#2C2416] mb-4">Thank You!</h2>
        <p className="text-[#7A6A52] text-sm leading-relaxed mb-8">
          Your postgraduate application to Godfrey Okoye University has been successfully submitted. You will be contacted at <strong>{form.email || "the email provided"}</strong> with further instructions.
        </p>
        <div className="bg-[#F5EFE4] rounded-lg p-4 mb-8 text-left space-y-1">
          <p className="text-xs"><span className="text-[#8B7355] font-medium">Programme:</span> <span className="text-[#2C2416]">{form.programme}</span></p>
          <p className="text-xs"><span className="text-[#8B7355] font-medium">Applicant:</span> <span className="text-[#2C2416]">{[form.firstName, form.lastName].filter(Boolean).join(" ")}</span></p>
        </div>
        <button onClick={() => { setForm(defaultForm()); setStep("programme"); setSubmitted(false); }}
          className="text-xs tracking-widest uppercase text-[#8B6914] border border-[#8B6914] px-8 py-3 rounded hover:bg-[#8B6914] hover:text-white transition-all font-semibold">
          New Application
        </button>
      </div>
    </div>
  );

  /* ── Main layout ────────────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-[#F5EFE4]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>

      {/* ── HEADER ── */}
      <header className="bg-[#2C2416] text-white sticky top-0 z-30 shadow-lg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
          {/* Logo */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-[#D4A853] flex-shrink-0 bg-[#D4A853]">
            <img
              src="https://www.jotform.com/uploads/Anthony_Chinedu/form_files/GOUNI%20LOGO.6651b61bea71e3.06336389.jpg"
              alt="GOUNI Logo"
              className="w-full h-full object-cover"
              onError={e => {
                const el = e.target as HTMLImageElement;
                el.style.display = "none";
                const parent = el.parentElement;
                if (parent) parent.innerHTML = '<span style="font-size:18px;font-weight:900;color:#2C2416;display:flex;align-items:center;justify-content:center;width:100%;height:100%">G</span>';
              }}
            />
          </div>
          {/* Title block */}
          <div className="min-w-0">
            <p className="text-[#D4A853] text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold leading-none mb-0.5">
              Godfrey Okoye University
            </p>
            <h1 className="text-base sm:text-xl font-bold leading-tight tracking-tight truncate">
              Postgraduate Admissions
            </h1>
            <p className="text-[#9A8A72] text-[10px] sm:text-xs tracking-wide mt-0.5 hidden sm:block">
              2024 / 2025 Academic Session
            </p>
          </div>
          {/* Badge */}
          <div className="ml-auto flex-shrink-0 hidden md:flex flex-col items-end">
            <span className="text-[10px] tracking-widest uppercase text-[#D4A853] font-semibold">Enugu, Nigeria</span>
            <span className="text-[10px] text-[#7A6A52]">www.gouni.edu.ng</span>
          </div>
        </div>
        {/* Gold stripe */}
        <div className="h-0.5 bg-gradient-to-r from-[#8B6914] via-[#F5D78E] to-[#8B6914]" />
      </header>

      {/* ── PAGE HEADING BAND ── */}
      <div className="bg-white border-b border-[#E8DECC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8B6914] mb-1">
                Online Application Portal
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#2C2416] leading-tight">
                PG Admission Application Form
              </h2>
              <p className="text-sm text-[#8B7355] mt-1">
                Complete all five sections carefully. Fields marked <span className="text-red-500 font-bold">*</span> are required.
              </p>
            </div>
            {/* <div className="flex items-center gap-2 bg-[#F5EFE4] border border-[#D4C5A9] rounded-lg px-4 py-2.5 self-start sm:self-auto">
              <svg className="w-4 h-4 text-[#8B6914] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              <div>
                <p className="text-[10px] font-bold text-[#2C2416] leading-none">Secure Form</p>
                <p className="text-[9px] text-[#8B7355]">Data is encrypted</p>
              </div>
            </div> */}
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="bg-white border border-[#D4C5A9] rounded-xl shadow-sm overflow-hidden">

          {/* Step indicator inside a sticky top panel */}
          <div className="px-5 sm:px-8 pt-6 pb-0 border-b border-[#EDE5D8] bg-white sticky top-[57px] z-20">
            <StepIndicator current={step} />
          </div>

          <div className="px-5 sm:px-8 pt-7 pb-8">

            {/* ══ STEP 1 — Programme ══ */}
            {step === "programme" && (
              <section>
                <SectionHeading step={1} title="Programme Selection"
                  subtitle="Choose your desired admission type, faculty, and programme of study. Available programmes will filter based on your selections." />

                <Field>
                  <Label required>Admission Type</Label>
                  <Select value={form.admissionType} onChange={e => {
                    set("faculty",""); set("programme",""); set("admissionType", e.target.value);
                  }}>
                    <option value="">— Please Select —</option>
                    {["Master's","PGD","PhD"].map(v => <option key={v}>{v}</option>)}
                  </Select>
                </Field>

                <Field>
                  <Label required>Faculty</Label>
                  <Select value={form.faculty} onChange={e => { set("programme",""); set("faculty", e.target.value); }}
                    disabled={!form.admissionType}>
                    <option value="">— Please Select —</option>
                    {availableFaculties.map(f => <option key={f}>{f}</option>)}
                  </Select>
                  {!form.admissionType && <p className="text-[11px] text-[#C4B49A] mt-1.5 ml-0.5">Select an admission type first</p>}
                </Field>

                <Field>
                  <Label required>Programme</Label>
                  <Select value={form.programme} onChange={e => set("programme", e.target.value)}
                    disabled={!form.faculty || availableProgrammes.length === 0}>
                    <option value="">— Please Select —</option>
                    {availableProgrammes.map(p => <option key={p}>{p}</option>)}
                  </Select>
                  {form.faculty && availableProgrammes.length === 0 && (
                    <p className="text-[11px] text-amber-600 mt-1.5 ml-0.5">No programmes available for this combination</p>
                  )}
                </Field>

                {form.programme && (
                  <div className="mt-5 bg-[#F5EFE4] border border-[#D4C5A9] rounded-lg p-4 flex items-start gap-3">
                    <svg className="w-5 h-5 text-[#8B6914] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <div>
                      <p className="text-xs font-bold text-[#2C2416]">Selected Programme</p>
                      <p className="text-sm text-[#8B6914] font-medium mt-0.5">{form.programme}</p>
                      <p className="text-[11px] text-[#8B7355] mt-0.5">{form.admissionType} · {form.faculty}</p>
                    </div>
                  </div>
                )}

                <NavRow
                  onNext={() => { if (form.admissionType && form.faculty && form.programme) nav("personal"); }}
                  nextDisabled={!form.admissionType || !form.faculty || !form.programme}
                />
              </section>
            )}

            {/* ══ STEP 2 — Personal Details ══ */}
            {step === "personal" && (
              <section>
                <SectionHeading step={2} title="Personal Details"
                  subtitle="Provide your personal information exactly as it appears on your official documents." />

                {/* Title + Name */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <Field className="col-span-1">
                    <Label>Title</Label>
                    <Select value={form.title} onChange={e => set("title", e.target.value)}>
                      <option value="">Select</option>
                      {["Mr.","Mrs.","MISS.","Dr.","Prof.","Others"].map(v => <option key={v}>{v}</option>)}
                    </Select>
                  </Field>
                  {form.title === "Others" && (
                    <Field className="col-span-2">
                      <Label>Specify</Label>
                      <Input value={form.titleOther} onChange={e => set("titleOther", e.target.value)} placeholder="Your title" />
                    </Field>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Field>
                    <Label required>First Name</Label>
                    <Input value={form.firstName} onChange={e => set("firstName", e.target.value)} placeholder="Given name" />
                  </Field>
                  <Field>
                    <Label required>Last Name</Label>
                    <Input value={form.lastName} onChange={e => set("lastName", e.target.value)} placeholder="Surname" />
                  </Field>
                  <Field>
                    <Label>Other Name</Label>
                    <Input value={form.otherName} onChange={e => set("otherName", e.target.value)} placeholder="Middle name (optional)" />
                  </Field>
                </div>

                <Field className="max-w-xs">
                  <Label required>Gender</Label>
                  <Select value={form.gender} onChange={e => set("gender", e.target.value)}>
                    <option value="">— Please Select —</option>
                    <option>Male</option><option>Female</option>
                  </Select>
                </Field>

                <Divider>Contact Address</Divider>

                <Field>
                  <Label required>Street Address</Label>
                  <Input value={form.street} onChange={e => set("street", e.target.value)} placeholder="Street address" className="mb-2" />
                  <Input value={form.street2} onChange={e => set("street2", e.target.value)} placeholder="Apartment, suite, etc. (optional)" />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Field>
                    <Label>City</Label>
                    <Input value={form.city} onChange={e => set("city", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>State / Province</Label>
                    <Input value={form.state} onChange={e => set("state", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>Zip / Postal Code</Label>
                    <Input value={form.zip} onChange={e => set("zip", e.target.value)} />
                  </Field>
                </div>

                <Field className="max-w-sm">
                  <Label>Country</Label>
                  <Input value={form.country} onChange={e => set("country", e.target.value)} placeholder="e.g. Nigeria" />
                </Field>

                <Divider>Background Information</Divider>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field>
                    <Label>Date of Birth</Label>
                    <Input type="date" value={form.dob} onChange={e => set("dob", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>State of Origin</Label>
                    <Input value={form.stateOfOrigin} onChange={e => set("stateOfOrigin", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>Local Government Area</Label>
                    <Input value={form.lga} onChange={e => set("lga", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>Home Town</Label>
                    <Input value={form.hometown} onChange={e => set("hometown", e.target.value)} />
                  </Field>
                  <Field>
                    <Label required>Nationality</Label>
                    <Input value={form.nationality} onChange={e => set("nationality", e.target.value)} placeholder="e.g. Nigerian" />
                  </Field>
                  <Field>
                    <Label required>Religion</Label>
                    <Input value={form.religion} onChange={e => set("religion", e.target.value)} />
                  </Field>
                </div>

                <Divider>Contact & Additional</Divider>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field>
                    <Label required>Phone Number</Label>
                    <Input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+234 800 000 0000" />
                  </Field>
                  <Field>
                    <Label>Email Address</Label>
                    <Input type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="example@email.com" />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field>
                    <Label>Disability</Label>
                    <Select value={form.disability} onChange={e => set("disability", e.target.value)}>
                      <option value="">— Please Select —</option>
                      <option>YES</option><option>NO</option>
                    </Select>
                  </Field>
                  <Field>
                    <Label>Hobbies</Label>
                    <Input value={form.hobbies} onChange={e => set("hobbies", e.target.value)} placeholder="Reading, sports, etc." />
                  </Field>
                </div>

                <Divider>Parents / Sponsor</Divider>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field>
                    <Label>Name</Label>
                    <Input value={form.sponsorName} onChange={e => set("sponsorName", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>Phone Number</Label>
                    <Input type="tel" value={form.sponsorPhone} onChange={e => set("sponsorPhone", e.target.value)} />
                  </Field>
                </div>

                <Divider>Next of Kin</Divider>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field>
                    <Label>Name</Label>
                    <Input value={form.nextOfKinName} onChange={e => set("nextOfKinName", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>Phone Number</Label>
                    <Input type="tel" value={form.nextOfKinPhone} onChange={e => set("nextOfKinPhone", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>Contact Address</Label>
                    <Input value={form.nextOfKinAddress} onChange={e => set("nextOfKinAddress", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>Relationship to Applicant</Label>
                    <Input value={form.relationship} onChange={e => set("relationship", e.target.value)} placeholder="e.g. Father, Spouse" />
                  </Field>
                </div>

                <NavRow onBack={() => nav("programme")} onNext={() => nav("academic")} />
              </section>
            )}

            {/* ══ STEP 3 — Academic ══ */}
            {step === "academic" && (
              <section>
                <SectionHeading step={3} title="Academic Details"
                  subtitle="Enter your O-Level (WAEC / NECO / NABTEB) examination results. You may provide results from up to two sittings." />

                {/* First Attempt */}
                <Divider>O-Level Result — First Attempt</Divider>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                  <Field>
                    <Label required>Exam Type</Label>
                    <Input value={form.examType1} onChange={e => set("examType1", e.target.value)} placeholder="e.g. WAEC, NECO" />
                  </Field>
                  <Field>
                    <Label required>Exam Number</Label>
                    <Input value={form.examNumber1} onChange={e => set("examNumber1", e.target.value)} />
                  </Field>
                  <Field>
                    <Label required>Exam Year</Label>
                    <Input value={form.examYear1} onChange={e => set("examYear1", e.target.value)} placeholder="YYYY" maxLength={4} />
                  </Field>
                </div>

                <div className="overflow-x-auto rounded-lg border border-[#D4C5A9] mb-8">
                  <table className="w-full min-w-[340px] text-sm">
                    <thead>
                      <tr className="bg-[#F5EFE4]">
                        <th className="text-left py-3 px-3 text-[10px] tracking-widest font-bold text-[#8B6914] uppercase w-8">#</th>
                        <th className="text-left py-3 px-3 text-[10px] tracking-widest font-bold text-[#8B6914] uppercase">Subject</th>
                        <th className="text-left py-3 px-3 text-[10px] tracking-widest font-bold text-[#8B6914] uppercase w-28">Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {form.oLevelResults1.map((row, i) => (
                        <tr key={i} className={`border-t border-[#EDE5D8] ${i % 2 === 0 ? "" : "bg-[#FDFAF6]"}`}>
                          <td className="py-1.5 px-3 text-[#C4B49A] text-xs font-medium">{i + 1}</td>
                          <td className="py-1.5 px-2">
                            <Input value={row.subject} onChange={e => {
                              const a = [...form.oLevelResults1]; a[i] = { ...a[i], subject: e.target.value }; set("oLevelResults1", a);
                            }} placeholder="Subject name" />
                          </td>
                          <td className="py-1.5 px-2">
                            <Select value={row.grade} onChange={e => {
                              const a = [...form.oLevelResults1]; a[i] = { ...a[i], grade: e.target.value }; set("oLevelResults1", a);
                            }}>
                              <option value="">—</option>
                              {GRADES.map(g => <option key={g}>{g}</option>)}
                            </Select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Second Attempt */}
                <Divider>O-Level Result — Second Attempt (Optional)</Divider>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                  <Field>
                    <Label>Exam Type</Label>
                    <Input value={form.examType2} onChange={e => set("examType2", e.target.value)} placeholder="e.g. NECO, NABTEB" />
                  </Field>
                  <Field>
                    <Label>Exam Number</Label>
                    <Input value={form.examNumber2} onChange={e => set("examNumber2", e.target.value)} />
                  </Field>
                  <Field>
                    <Label>Exam Year</Label>
                    <Input value={form.examYear2} onChange={e => set("examYear2", e.target.value)} placeholder="YYYY" maxLength={4} />
                  </Field>
                </div>

                <div className="overflow-x-auto rounded-lg border border-[#D4C5A9]">
                  <table className="w-full min-w-[340px] text-sm">
                    <thead>
                      <tr className="bg-[#F5EFE4]">
                        <th className="text-left py-3 px-3 text-[10px] tracking-widest font-bold text-[#8B6914] uppercase w-8">#</th>
                        <th className="text-left py-3 px-3 text-[10px] tracking-widest font-bold text-[#8B6914] uppercase">Subject</th>
                        <th className="text-left py-3 px-3 text-[10px] tracking-widest font-bold text-[#8B6914] uppercase w-28">Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {form.oLevelResults2.map((row, i) => (
                        <tr key={i} className={`border-t border-[#EDE5D8] ${i % 2 === 0 ? "" : "bg-[#FDFAF6]"}`}>
                          <td className="py-1.5 px-3 text-[#C4B49A] text-xs font-medium">{i + 1}</td>
                          <td className="py-1.5 px-2">
                            <Input value={row.subject} onChange={e => {
                              const a = [...form.oLevelResults2]; a[i] = { ...a[i], subject: e.target.value }; set("oLevelResults2", a);
                            }} placeholder="Subject name" />
                          </td>
                          <td className="py-1.5 px-2">
                            <Select value={row.grade} onChange={e => {
                              const a = [...form.oLevelResults2]; a[i] = { ...a[i], grade: e.target.value }; set("oLevelResults2", a);
                            }}>
                              <option value="">—</option>
                              {GRADES.map(g => <option key={g}>{g}</option>)}
                            </Select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <NavRow onBack={() => nav("personal")} onNext={() => nav("education")} />
              </section>
            )}

            {/* ══ STEP 4 — Previous Education ══ */}
            {step === "education" && (
              <section>
                <SectionHeading step={4} title="Previous Education"
                  subtitle="List your post-secondary qualifications in chronological order. Include all degrees, diplomas, or certificates obtained." />

                {form.prevEducation.map((row, i) => (
                  <div key={i} className="border border-[#D4C5A9] rounded-lg p-4 sm:p-6 mb-5 bg-[#FDFAF6]">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 rounded-full bg-[#8B6914] flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">{i + 1}</div>
                      <p className="text-xs font-bold tracking-[0.15em] text-[#8B6914] uppercase">Institution {i + 1}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Field>
                        <Label>Institution</Label>
                        <Input value={row.institution} onChange={e => {
                          const a = [...form.prevEducation]; a[i] = { ...a[i], institution: e.target.value }; set("prevEducation", a);
                        }} placeholder="University / Polytechnic / College" />
                      </Field>
                      <Field>
                        <Label>Course of Study</Label>
                        <Input value={row.course} onChange={e => {
                          const a = [...form.prevEducation]; a[i] = { ...a[i], course: e.target.value }; set("prevEducation", a);
                        }} placeholder="e.g. B.Sc. Computer Science" />
                      </Field>
                      <Field>
                        <Label>CGPA</Label>
                        <Input value={row.cgpa} onChange={e => {
                          const a = [...form.prevEducation]; a[i] = { ...a[i], cgpa: e.target.value }; set("prevEducation", a);
                        }} placeholder="e.g. 4.50 / 5.00" />
                      </Field>
                      <Field>
                        <Label>Certificate Obtained</Label>
                        <Input value={row.cert} onChange={e => {
                          const a = [...form.prevEducation]; a[i] = { ...a[i], cert: e.target.value }; set("prevEducation", a);
                        }} placeholder="B.Sc., HND, OND, etc." />
                      </Field>
                      <Field>
                        <Label>Class of Certificate</Label>
                        <Input value={row.certClass} onChange={e => {
                          const a = [...form.prevEducation]; a[i] = { ...a[i], certClass: e.target.value }; set("prevEducation", a);
                        }} placeholder="First Class, 2:1, Upper Credit…" />
                      </Field>
                      <Field>
                        <Label>Graduation Year</Label>
                        <Input value={row.gradYear} onChange={e => {
                          const a = [...form.prevEducation]; a[i] = { ...a[i], gradYear: e.target.value }; set("prevEducation", a);
                        }} placeholder="YYYY" maxLength={4} />
                      </Field>
                    </div>
                  </div>
                ))}

                <NavRow onBack={() => nav("academic")} onNext={() => nav("referee")} />
              </section>
            )}

            {/* ══ STEP 5 — Referee & Submit ══ */}
            {step === "referee" && (
              <section>
                <SectionHeading step={5} title="Referees & Declaration"
                  subtitle="Provide two academic or professional referees. They should be familiar with your academic abilities and character." />

                {form.referees.map((ref, i) => (
                  <div key={i} className="border border-[#D4C5A9] rounded-lg p-4 sm:p-6 mb-5 bg-[#FDFAF6]">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 rounded-full bg-[#2C2416] flex items-center justify-center text-[#D4A853] text-[10px] font-bold flex-shrink-0">{i + 1}</div>
                      <p className="text-xs font-bold tracking-[0.15em] text-[#2C2416] uppercase">Referee {i + 1}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <Field>
                        <Label>Full Name</Label>
                        <Input value={ref.name} onChange={e => {
                          const a = [...form.referees]; a[i] = { ...a[i], name: e.target.value }; set("referees", a);
                        }} placeholder="Dr. / Prof. Name" />
                      </Field>
                      <Field>
                        <Label>Phone Number</Label>
                        <Input type="tel" value={ref.phone} onChange={e => {
                          const a = [...form.referees]; a[i] = { ...a[i], phone: e.target.value }; set("referees", a);
                        }} />
                      </Field>
                      <Field>
                        <Label>Email Address</Label>
                        <Input type="email" value={ref.email} onChange={e => {
                          const a = [...form.referees]; a[i] = { ...a[i], email: e.target.value }; set("referees", a);
                        }} />
                      </Field>
                    </div>
                  </div>
                ))}

                <Divider>Additional Information</Divider>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field>
                    <Label required>How did you hear about us?</Label>
                    <Select value={form.heardFrom} onChange={e => set("heardFrom", e.target.value)}>
                      <option value="">— Please Select —</option>
                      {["Newspaper","Internet","Magazine","Website","Staff","Student","Google","Billboard","Other"].map(v => <option key={v}>{v}</option>)}
                    </Select>
                  </Field>
                  {form.heardFrom === "Other" && (
                    <Field>
                      <Label>Please specify</Label>
                      <Input value={form.heardOther} onChange={e => set("heardOther", e.target.value)} />
                    </Field>
                  )}
                </div>

                <Field>
                  <Label>Will you recommend us to others?</Label>
                  <div className="flex flex-wrap gap-3 mt-2">
                    {["Yes","No","Maybe"].map(v => (
                      <label key={v} className={`flex items-center gap-2 cursor-pointer border rounded-lg px-4 py-2.5 transition-all text-sm font-medium ${
                        form.recommend === v
                          ? "border-[#8B6914] bg-[#8B6914]/10 text-[#8B6914]"
                          : "border-[#D4C5A9] bg-white text-[#4A3E30] hover:border-[#8B6914]"
                      }`}>
                        <input type="radio" name="recommend" value={v} checked={form.recommend === v}
                          onChange={() => set("recommend", v)} className="sr-only" />
                        {v}
                      </label>
                    ))}
                  </div>
                </Field>

                <Divider>Declaration</Divider>

                <label className="flex items-start gap-3 cursor-pointer group p-4 border border-[#D4C5A9] rounded-lg hover:border-[#8B6914] transition-all bg-[#FDFAF6]">
                  <div className={`w-5 h-5 mt-0.5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                    form.agreeInfo ? "bg-[#8B6914] border-[#8B6914]" : "border-[#D4C5A9] bg-white"
                  }`}>
                    {form.agreeInfo && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>}
                  </div>
                  <input type="checkbox" checked={form.agreeInfo} onChange={e => set("agreeInfo", e.target.checked)} className="sr-only" />
                  <span className="text-sm text-[#4A3E30] leading-relaxed">
                    <span className="text-red-500 font-bold mr-1">*</span>
                    I hereby declare that all information provided in this application is true, complete, and accurate. I understand that any false or misleading information may result in the cancellation of my admission to Godfrey Okoye University.
                  </span>
                </label>

                {/* Application summary */}
                <div className="mt-6 rounded-lg border border-[#D4C5A9] overflow-hidden">
                  <div className="bg-[#2C2416] px-5 py-3">
                    <p className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#D4A853]">Application Summary</p>
                  </div>
                  <div className="p-5 bg-[#F5EFE4] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      { label: "Admission Type", value: form.admissionType },
                      { label: "Faculty", value: form.faculty },
                      { label: "Programme", value: form.programme },
                      { label: "Applicant Name", value: [form.firstName, form.lastName].filter(Boolean).join(" ") },
                      { label: "Email", value: form.email },
                      { label: "Phone", value: form.phone },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-white rounded-lg border border-[#E8DECC] px-4 py-3">
                        <p className="text-[10px] tracking-widest uppercase text-[#8B7355] font-semibold mb-0.5">{label}</p>
                        <p className="text-sm font-semibold text-[#2C2416] break-words">{value || <span className="text-[#C4B49A] font-normal">Not provided</span>}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <NavRow
                  onBack={() => nav("education")}
                  onNext={() => { if (form.agreeInfo) setSubmitted(true); }}
                  nextLabel="Submit Application"
                  nextDisabled={!form.agreeInfo}
                />
              </section>
            )}

          </div>{/* /px-5 */}
        </div>{/* /card */}

        {/* Footer */}
        <div className="mt-8 text-center space-y-1">
          <p className="text-[#B8A88A] text-xs tracking-wide">
            © {new Date().getFullYear()} Godfrey Okoye University · Postgraduate School · Enugu, Nigeria
          </p>
          <p className="text-[#C4B49A] text-[10px]">
            For enquiries contact: <span className="text-[#8B6914]">pg@gouni.edu.ng</span>
          </p>
        </div>
      </main>
    </div>
  );
}