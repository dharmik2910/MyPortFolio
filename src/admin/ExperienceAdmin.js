import React, { useRef, useState } from "react";
import { FiArrowDown, FiArrowUp, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";
import { api } from "./api";
import { Button, Card, IconButton, Modal, SaveBar, StringList, TextInput, Toggle, move } from "./ui";

const EMPTY = { title: "", company: "", duration: "", description: [] };

const ExperienceEditor = ({ exp, onClose, onSaved }) => {
  const [draft, setDraft] = useState({ ...EMPTY, ...exp });
  const set = (field) => (value) => setDraft((d) => ({ ...d, [field]: value }));

  return (
    <Modal title={exp ? "Edit experience" : "Add experience"} onClose={onClose}>
      <div className="space-y-5">
        <TextInput label="Job title" value={draft.title} onChange={(e) => set("title")(e.target.value)} placeholder="Full Stack Engineer" />
        <TextInput label="Company" value={draft.company} onChange={(e) => set("company")(e.target.value)} placeholder="Acme Inc." />
        <TextInput label="Duration" value={draft.duration} onChange={(e) => set("duration")(e.target.value)} placeholder="Jan 2025 — Jun 2025" />
        <StringList
          label="Description bullets"
          multiline
          items={draft.description}
          onChange={set("description")}
          placeholder="What you worked on…"
          addLabel="Add bullet"
        />
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={() => { onSaved(draft); onClose(); }} disabled={!draft.title || !draft.company}>
          {exp ? "Update" : "Add"}
        </Button>
      </div>
    </Modal>
  );
};

const ExperienceAdmin = ({ experience, setExperience, profile, onProfileSaved }) => {
  const [editing, setEditing] = useState(null); // index or "new"
  const [saving, setSaving] = useState(false);
  const savedRef = useRef(JSON.stringify(experience));
  const dirty = JSON.stringify(experience) !== savedRef.current;
  const visible = profile.showExperience !== false;

  const toggleVisibility = async () => {
    const updated = { ...profile, showExperience: !visible };
    try {
      const { value } = await api("settings", { method: "PUT", body: { key: "profile", value: updated } });
      onProfileSaved("profile", value);
      toast.success(visible ? "Experience section hidden" : "Experience section visible");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const save = async () => {
    setSaving(true);
    try {
      const { value } = await api("settings", { method: "PUT", body: { key: "experience", value: experience } });
      savedRef.current = JSON.stringify(value);
      setExperience(value);
      toast.success("Experience saved");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const onSaved = (item) => {
    if (editing === "new") {
      setExperience([...experience, item]);
    } else {
      setExperience(experience.map((e, i) => (i === editing ? item : e)));
    }
  };

  const remove = (index) => setExperience(experience.filter((_, i) => i !== index));

  return (
    <>
      <Card title="Visibility">
        <Toggle
          label="Show Experience section"
          hint="Toggles the Experience timeline on the public site."
          checked={visible}
          onChange={toggleVisibility}
        />
      </Card>

      <Card
        title={`${experience.length} experience${experience.length !== 1 ? "s" : ""}`}
        actions={
          <Button onClick={() => setEditing("new")}>
            <FiPlus /> Add experience
          </Button>
        }
      >
        {experience.length === 0 && (
          <p className="text-cream-mute">No experience entries yet — add your first one above.</p>
        )}
        <ul className="space-y-2">
          {experience.map((exp, i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-2xl border border-cream/10 bg-ink/60 p-4"
            >
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-cream">{exp.title}</p>
                <p className="text-sm text-cream-dim">
                  {exp.company} · {exp.duration}
                </p>
                <p className="mt-1 text-xs text-cream-mute">
                  {exp.description?.length || 0} bullet{exp.description?.length !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                <IconButton
                  label="Move up"
                  disabled={i === 0}
                  onClick={() => setExperience(move(experience, i, i - 1))}
                >
                  <FiArrowUp />
                </IconButton>
                <IconButton
                  label="Move down"
                  disabled={i === experience.length - 1}
                  onClick={() => setExperience(move(experience, i, i + 1))}
                >
                  <FiArrowDown />
                </IconButton>
                <IconButton label="Edit" onClick={() => setEditing(i)}>
                  <FiEdit2 />
                </IconButton>
                <IconButton label="Delete" onClick={() => remove(i)}>
                  <FiTrash2 />
                </IconButton>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      {editing !== null && (
        <ExperienceEditor
          exp={editing === "new" ? null : experience[editing]}
          onClose={() => setEditing(null)}
          onSaved={onSaved}
        />
      )}

      <SaveBar dirty={dirty} saving={saving} onSave={save} onReset={() => setExperience(JSON.parse(savedRef.current))} />
    </>
  );
};

export default ExperienceAdmin;
