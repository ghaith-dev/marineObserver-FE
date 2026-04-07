/**
 * Marine Observer – Survey Template Maker (Ionic React)
 * Plain JavaScript — no TypeScript.
 */

import { useState } from "react";
import {
  IonApp,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonContent,
  IonTextarea,
  IonInput,
  IonLabel,
} from "@ionic/react";
import {
  ellipsisVertical,
  gridOutline,
  addCircleOutline,
  personOutline,
  eyeOutline,
  timeOutline,
  saveOutline,
  listOutline,
  textOutline,
  analyticsOutline,
  cameraOutline,
  addCircle,
  addOutline,
  radioButtonOffOutline,
  radioButtonOnOutline,
  waterOutline,
} from "ionicons/icons";

// ─── Styles ───────────────────────────────────────────────────────────────────

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Public+Sans:wght@400;500;600&display=swap');

  :root {
    --ion-font-family: 'Public Sans', sans-serif;
    --ion-background-color: #f4f5f6;
    --ion-text-color: #191c1d;
  }
  ion-app, ion-page { font-family: 'Public Sans', sans-serif; }

  .stm-toolbar {
    --background: #ffffff;
    --border-color: #e8eaeb;
    --padding-start: 16px;
    --padding-end: 12px;
  }
  .stm-toolbar-logo { display: flex; align-items: center; gap: 8px; }
  .stm-toolbar-logo ion-icon { font-size: 22px; color: #006b5f; }
  .stm-toolbar-title {
    font-family: 'Manrope', sans-serif;
    font-weight: 800; font-size: 1rem;
    letter-spacing: -0.02em; color: #191c1d;
  }

  .stm-content { --background: #f4f5f6; --padding-bottom: 80px; }
  .stm-scroll { padding: 24px 16px 32px; }

  .page-eyebrow {
    font-size: 10px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.16em;
    color: #006b5f; margin: 0 0 6px;
  }
  .page-title {
    font-family: 'Manrope', sans-serif;
    font-weight: 800; font-size: 1.9rem;
    letter-spacing: -0.03em; color: #191c1d;
    margin: 0 0 10px; line-height: 1.15;
  }
  .page-desc {
    font-size: 0.88rem; color: #40484c;
    line-height: 1.55; margin: 0 0 20px;
  }

  .autosave-chip {
    border: 1px solid #e1e3e4;
    border-radius: 20px;
    font-size: 11px; font-weight: 600;
    letter-spacing: 0.04em; text-transform: uppercase;
    padding: 6px 14px; background: #ffffff; color: #40484c;
    display: inline-flex; align-items: center; gap: 6px;
    margin-bottom: 24px;
  }
  .autosave-chip ion-icon { color: #40484c; font-size: 15px; }

  .stm-card {
    background: #ffffff; border-radius: 16px;
    padding: 20px; margin-bottom: 16px;
    box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  }
  .card-section-label {
    font-size: 9px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.14em;
    color: #70787c; margin: 0 0 12px;
  }

  .stm-input {
    --background: #f2f4f5; --color: #191c1d;
    --placeholder-color: #a0a8ac; --border-radius: 10px;
    --padding-start: 14px; --padding-end: 14px;
    --padding-top: 14px; --padding-bottom: 14px;
    --border-color: transparent; --border-width: 0;
    --highlight-color-focused: #006b5f;
    font-size: 0.88rem; margin-bottom: 10px; border-radius: 10px;
  }
  .stm-textarea {
    --background: #f2f4f5; --color: #191c1d;
    --placeholder-color: #a0a8ac; --border-radius: 10px;
    --padding-start: 14px; --padding-end: 14px;
    --padding-top: 14px; --padding-bottom: 14px;
    --border-color: transparent; --border-width: 0;
    --highlight-color-focused: #006b5f;
    font-size: 0.88rem; min-height: 100px; border-radius: 10px;
  }

  .cta-banner {
    background: #003544; border-radius: 16px;
    padding: 22px 20px; margin-bottom: 16px;
    position: relative; overflow: hidden;
  }
  .cta-banner::after {
    content: '⚓'; position: absolute; right: 16px; bottom: 12px;
    font-size: 52px; opacity: 0.07; pointer-events: none;
  }
  .cta-banner-title {
    font-family: 'Manrope', sans-serif;
    font-weight: 800; font-size: 1.2rem;
    color: #ffffff; margin: 0 0 6px;
  }
  .cta-banner-desc {
    font-size: 0.82rem; color: rgba(255,255,255,0.65);
    line-height: 1.5; margin: 0 0 18px;
  }
  .cta-save-btn {
    --background: #76f4e0; --color: #00201c;
    --border-radius: 12px; --padding-top: 16px; --padding-bottom: 16px;
    --box-shadow: none; font-family: 'Manrope', sans-serif;
    font-weight: 800; font-size: 0.88rem;
    letter-spacing: 0.04em; width: 100%; margin: 0;
  }

  .add-entry-row {
    display: flex; align-items: center;
    gap: 8px; margin-bottom: 16px; flex-wrap: wrap;
  }
  .add-entry-label {
    font-size: 10px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.12em;
    color: #70787c; width: 100%; margin-bottom: 4px;
  }
  .entry-type-btn {
    --background: #ffffff; --color: #40484c;
    --border-radius: 10px;
    --padding-start: 12px; --padding-end: 12px;
    --padding-top: 10px; --padding-bottom: 10px;
    --box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    font-size: 0.78rem; font-weight: 600;
    border: 1px solid #e1e3e4; height: auto; margin: 0;
  }
  .entry-type-btn ion-icon { font-size: 15px; margin-right: 5px; }
  .entry-type-btn.active { --background: #e8faf7; --color: #006b5f; border-color: #006b5f; }

  .question-card {
    background: #ffffff; border-radius: 16px;
    margin-bottom: 14px; overflow: hidden;
    box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    border-left: 4px solid #006b5f;
  }
  .question-card-inner { padding: 18px 16px; }
  .question-number {
    display: inline-flex; align-items: center; justify-content: center;
    width: 28px; height: 28px;
    background: #006b5f; color: #ffffff;
    border-radius: 8px; font-size: 11px; font-weight: 800;
    margin-right: 10px; flex-shrink: 0;
    font-family: 'Manrope', sans-serif;
  }
  .question-title-row { display: flex; align-items: center; margin-bottom: 14px; }
  .question-title {
    font-family: 'Manrope', sans-serif;
    font-weight: 700; font-size: 1.05rem; color: #191c1d; margin: 0;
  }

  .mc-options { display: flex; flex-wrap: wrap; gap: 8px; }
  .mc-option {
    display: flex; align-items: center; gap: 6px;
    padding: 8px 14px; border: 1.5px solid #e1e3e4;
    border-radius: 10px; font-size: 0.82rem; font-weight: 500;
    color: #40484c; cursor: pointer; background: #f8fafb;
    transition: border-color 0.15s, background 0.15s;
  }
  .mc-option.selected { border-color: #006b5f; background: #e8faf7; color: #006b5f; font-weight: 600; }
  .mc-option ion-icon { font-size: 16px; flex-shrink: 0; }
  .mc-add-option {
    display: flex; align-items: center; gap: 6px;
    padding: 8px 14px; border: 1.5px dashed #c0c8cc;
    border-radius: 10px; font-size: 0.82rem; font-weight: 500;
    color: #70787c; cursor: pointer; background: transparent;
  }
  .mc-add-option ion-icon { font-size: 16px; color: #70787c; }

  .photo-upload-area {
    border: 2px dashed #c0c8cc; border-radius: 12px;
    padding: 32px 16px; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 8px; background: #f8fafb; cursor: pointer;
  }
  .photo-upload-area ion-icon { font-size: 32px; color: #a0a8ac; }
  .photo-upload-label {
    font-size: 10px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.12em;
    color: #a0a8ac; margin: 0;
  }

  .slider-track-wrap { padding: 8px 0 4px; }
  .slider-track {
    position: relative; height: 6px;
    background: #e1e3e4; border-radius: 3px; margin-bottom: 8px;
  }
  .slider-fill {
    position: absolute; left: 0; top: 0; bottom: 0;
    width: 55%; background: #003544; border-radius: 3px;
  }
  .slider-thumb {
    position: absolute; top: 50%; left: 55%;
    transform: translate(-50%, -50%);
    width: 16px; height: 16px; background: #003544;
    border-radius: 50%; border: 2px solid #fff;
    box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  }
  .slider-labels {
    display: flex; justify-content: space-between;
    font-size: 9px; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.08em; color: #70787c;
  }

  .add-field-card {
    border: 2px dashed #c0c8cc; border-radius: 16px;
    padding: 28px 16px; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 6px; background: transparent; cursor: pointer; margin-bottom: 16px;
  }
  .add-field-icon {
    width: 36px; height: 36px; background: #e1e3e4;
    border-radius: 50%; display: flex; align-items: center;
    justify-content: center; margin-bottom: 4px;
  }
  .add-field-icon ion-icon { font-size: 20px; color: #40484c; }
  .add-field-title {
    font-family: 'Manrope', sans-serif;
    font-weight: 700; font-size: 0.95rem; color: #40484c; margin: 0;
  }
  .add-field-sub { font-size: 0.78rem; color: #70787c; margin: 0; }

  ion-tab-bar {
    --background: rgba(255,255,255,0.92);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    border-top: 1px solid #e8eaeb;
    box-shadow: 0 -4px 16px rgba(0,0,0,0.05);
    height: 64px; padding-bottom: env(safe-area-inset-bottom);
  }
  ion-tab-button {
    --color: #70787c; --color-selected: #003544;
    font-family: 'Public Sans', sans-serif;
    font-size: 9px; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.06em;
  }
  ion-tab-button.tab-selected {
    background: #e0faf5; border-radius: 14px;
    margin: 6px 4px; height: calc(100% - 12px);
  }
  ion-tab-button.tab-selected ion-label { color: #003544; }
`;

// ─── Static data ──────────────────────────────────────────────────────────────

const INITIAL_FIELDS = [
  {
    id: 1,
    type: "multiple_choice",
    title: "Observed Species Density",
    options: [
      { id: 1, label: "Low (0-5)",       selected: true  },
      { id: 2, label: "Moderate (6-20)", selected: false },
      { id: 3, label: "High (21+)",      selected: false },
    ],
  },
  {
    id: 2,
    type: "photo",
    title: "Specimen Documentation",
  },
  {
    id: 3,
    type: "slider",
    title: "Benthic Substrate Visibility (%)",
    sliderMin: "0% (Opaque)",
    sliderMid: "50%",
    sliderMax: "100% (Clear)",
  },
];

const ENTRY_TYPES = [
  { type: "multiple_choice", label: "Multiple Choice", icon: listOutline      },
  { type: "text",            label: "Text",            icon: textOutline       },
  { type: "slider",          label: "Slider",          icon: analyticsOutline  },
  { type: "photo",           label: "Photo",           icon: cameraOutline     },
];

const NAV_TABS = [
  { id: "dashboard", label: "Dashboard", icon: gridOutline       },
  { id: "observe",   label: "Observe",   icon: addCircleOutline  },
  { id: "templates", label: "Templates", icon: personOutline     },
  { id: "species",   label: "Species",   icon: eyeOutline        },
  { id: "history",   label: "History",   icon: timeOutline       },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function MultipleChoiceField({ field, onToggle, onAddOption }) {
  return (
    <div className="mc-options">
      {field.options.map((opt) => (
        <div
          key={opt.id}
          className={`mc-option ${opt.selected ? "selected" : ""}`}
          onClick={() => onToggle(field.id, opt.id)}
        >
          <IonIcon icon={opt.selected ? radioButtonOnOutline : radioButtonOffOutline} />
          {opt.label}
        </div>
      ))}
      <div className="mc-add-option" onClick={() => onAddOption(field.id)}>
        <IonIcon icon={addOutline} />
        Add Option
      </div>
    </div>
  );
}

function PhotoField() {
  return (
    <div className="photo-upload-area">
      <IonIcon icon={cameraOutline} />
      <p className="photo-upload-label">Image Upload Field</p>
    </div>
  );
}

function SliderField({ field }) {
  return (
    <div className="slider-track-wrap">
      <div className="slider-track">
        <div className="slider-fill" />
        <div className="slider-thumb" />
      </div>
      <div className="slider-labels">
        <span>{field.sliderMin}</span>
        <span>{field.sliderMid}</span>
        <span>{field.sliderMax}</span>
      </div>
    </div>
  );
}

function QuestionCard({ field, index, onToggle, onAddOption }) {
  return (
    <div className="question-card">
      <div className="question-card-inner">
        <div className="question-title-row">
          <span className="question-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="question-title">{field.title}</h3>
        </div>

        {field.type === "multiple_choice" && (
          <MultipleChoiceField
            field={field}
            onToggle={onToggle}
            onAddOption={onAddOption}
          />
        )}
        {field.type === "photo"  && <PhotoField />}
        {field.type === "slider" && <SliderField field={field} />}
        {field.type === "text"   && (
          <IonInput
            className="stm-input"
            placeholder="Enter text response..."
            fill="solid"
          />
        )}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SurveyTemplateMaker() {
  const [templateName, setTemplateName] = useState("");
  const [templateDesc, setTemplateDesc] = useState("");
  const [fields,       setFields]       = useState(INITIAL_FIELDS);
  const [activeType,   setActiveType]   = useState(null);

  function handleToggleOption(fieldId, optId) {
    setFields((prev) =>
      prev.map((f) =>
        f.id !== fieldId ? f : {
          ...f,
          options: f.options.map((o) => ({ ...o, selected: o.id === optId })),
        }
      )
    );
  }

  function handleAddOption(fieldId) {
    setFields((prev) =>
      prev.map((f) =>
        f.id !== fieldId ? f : {
          ...f,
          options: [
            ...(f.options || []),
            {
              id: Date.now(),
              label: `Option ${(f.options ? f.options.length : 0) + 1}`,
              selected: false,
            },
          ],
        }
      )
    );
  }

  function handleAddField() {
    const type = activeType || "multiple_choice";
    const newField = {
      id: Date.now(),
      type,
      title:
        type === "multiple_choice" ? "New Multiple Choice" :
        type === "text"            ? "New Text Field"       :
        type === "slider"          ? "New Slider Field"     :
                                     "New Photo Field",
      ...(type === "multiple_choice" ? {
        options: [
          { id: 1, label: "Option 1", selected: false },
          { id: 2, label: "Option 2", selected: false },
        ],
      } : {}),
      ...(type === "slider" ? {
        sliderMin: "0%", sliderMid: "50%", sliderMax: "100%",
      } : {}),
    };
    setFields((prev) => [...prev, newField]);
  }

  return (
    <IonApp>
      <style>{STYLES}</style>

      <IonPage>
        {/* Header */}
        <IonHeader translucent>
          <IonToolbar className="stm-toolbar">
            <IonTitle>
              <div className="stm-toolbar-logo">
                <IonIcon icon={waterOutline} />
                <span className="stm-toolbar-title">Marine Observer</span>
              </div>
            </IonTitle>
            <IonButtons slot="end">
              <IonButton fill="clear">
                <IonIcon slot="icon-only" icon={ellipsisVertical} style={{ color: "#40484c" }} />
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        {/* Scrollable content */}
        <IonContent className="stm-content" fullscreen>
          <div className="stm-scroll">

            <p className="page-eyebrow">Protocol Authoring</p>
            <h1 className="page-title">Survey Template Maker</h1>
            <p className="page-desc">
              Define rigorous observation parameters for field researchers. Ensure
              data integrity through structured input schemas.
            </p>

            <div className="autosave-chip">
              <IonIcon icon={timeOutline} />
              Draft Auto-Saved
            </div>

            {/* Template identity */}
            <div className="stm-card">
              <p className="card-section-label">Template Identity</p>
              <IonInput
                className="stm-input"
                placeholder="e.g., Coral Bleaching Assessment"
                value={templateName}
                onIonInput={(e) => setTemplateName(e.detail.value || "")}
                fill="solid"
              />
              <IonTextarea
                className="stm-textarea"
                placeholder="Observation objectives and methodology notes..."
                value={templateDesc}
                onIonInput={(e) => setTemplateDesc(e.detail.value || "")}
                fill="solid"
                autoGrow
              />
            </div>

            {/* CTA banner */}
            <div className="cta-banner">
              <p className="cta-banner-title">Ready for Field?</p>
              <p className="cta-banner-desc">
                Finalize this schema to make it available for all deep-sea observation units.
              </p>
              <IonButton className="cta-save-btn" expand="block">
                <IonIcon slot="start" icon={saveOutline} />
                Save Template
              </IonButton>
            </div>

            {/* Add entry type selector */}
            <div className="add-entry-row">
              <span className="add-entry-label">Add Entry:</span>
              {ENTRY_TYPES.map((et) => (
                <IonButton
                  key={et.type}
                  className={`entry-type-btn ${activeType === et.type ? "active" : ""}`}
                  fill="solid"
                  size="small"
                  onClick={() => setActiveType(activeType === et.type ? null : et.type)}
                >
                  <IonIcon slot="start" icon={et.icon} />
                  {et.label}
                </IonButton>
              ))}
            </div>

            {/* Question cards */}
            {fields.map((field, i) => (
              <QuestionCard
                key={field.id}
                field={field}
                index={i}
                onToggle={handleToggleOption}
                onAddOption={handleAddOption}
              />
            ))}

            {/* Add new field */}
            <div className="add-field-card" onClick={handleAddField}>
              <div className="add-field-icon">
                <IonIcon icon={addCircle} />
              </div>
              <p className="add-field-title">Add New Question Field</p>
              <p className="add-field-sub">Select a type above or click to add default</p>
            </div>

          </div>
        </IonContent>

        {/* Bottom tab bar */}
      
      </IonPage>
    </IonApp>
  );
}