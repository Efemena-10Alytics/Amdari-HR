"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

/**
 * The same WYSIWYG the Amdari admin uses: CKEditor 5's classic build.
 *
 * Loaded dynamically because CKEditor touches `window` on import and would
 * break server rendering. The two-stage load mirrors the admin's editor: the
 * React wrapper arrives via next/dynamic and the editor build via a
 * client-side import, with nothing rendered until both are ready.
 */
const CKEditor = dynamic(
  () => import("@ckeditor/ckeditor5-react").then((mod) => mod.CKEditor),
  {
    ssr: false,
    loading: () => <EditorSkeleton />,
  },
);

function EditorSkeleton() {
  return (
    <div className="flex h-40 items-center justify-center rounded-xl bg-[#F7F9FA]">
      <p className="text-sm text-[#94A3B8]">Loading editor…</p>
    </div>
  );
}

/** Just the part of CKEditor's instance callers actually use. */
type EditorInstance = { getData: () => string };

export type RichTextEditorProps = {
  initialData: string;
  /** Mirrors CKEditor's own signature; read the value with editor.getData(). */
  onChange: (event: unknown, editor: EditorInstance) => void;
};

export function RichTextEditor({ initialData, onChange }: RichTextEditorProps) {
  // Null until the build lands, which only happens on the client — so this
  // doubles as the "are we hydrated yet" flag, with no setState in render.
  const [build, setBuild] = useState<unknown>(null);

  useEffect(() => {
    let active = true;

    import("@ckeditor/ckeditor5-build-classic").then((mod) => {
      const ClassicEditor = mod.default ?? mod;
      // ClassicEditor is a class, and a class is a function: passing it
      // straight to the setter would make React treat it as an updater and
      // call it without `new`. The wrapper stores it instead.
      if (active) setBuild(() => ClassicEditor);
    });

    return () => {
      active = false;
    };
  }, []);

  if (!build) return <EditorSkeleton />;

  return (
    <div className="ck-amdari overflow-hidden rounded-xl border border-[#E6EDEF]">
      <CKEditor
        // The build arrives from a dynamic import, so its type is unknown here.
        editor={build as never}
        data={initialData}
        onChange={(event, editor) => onChange(event, editor as unknown as EditorInstance)}
      />
    </div>
  );
}

export default RichTextEditor;
