"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Plus,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Star,
  X,
} from "lucide-react";

type Card = {
  id: string;
  front: string;
  back: string;
  isStarred?: boolean;
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function PillButton({
  children,
  variant = "secondary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
}) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed";
  const styles =
    variant === "primary"
      ? "bg-black text-white hover:opacity-90"
      : variant === "danger"
      ? "bg-red-500 text-white hover:bg-red-600 active:bg-red-700"
      : "border border-slate-200 bg-white/70 hover:bg-white";

  return (
    <button className={cn(base, styles, className)} {...props}>
      {children}
    </button>
  );
}

function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
      <div>
        <h1 className="text-2xl font-medium text-slate-900 tracking-tight">
          {title}
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Review cards one at a time.
        </p>
      </div>
      <div className="flex gap-2">{children}</div>
    </div>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-10 text-center">
      <div className="mx-auto mb-4 h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center">
        <Plus className="h-6 w-6 text-slate-500" />
      </div>
      <h3 className="text-lg font-medium text-slate-900">{title}</h3>
      <p className="text-sm text-slate-500 mt-1">{description}</p>
    </div>
  );
}

function Modal({
  isOpen,
  title,
  onClose,
  children,
}: {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="font-medium text-slate-900">{title}</h3>
            <button
              onClick={onClose}
              className="rounded-lg p-2 hover:bg-slate-100"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Flashcard({
  card,
  onToggleStar,
}: {
  card: Card;
  onToggleStar: (id: string) => void;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="w-full">
      <div className="flex items-center justify-end mb-2">
        <button
          onClick={() => onToggleStar(card.id)}
          className={cn(
            "inline-flex items-center gap-2 text-sm px-3 py-2 rounded-lg border bg-white/70 hover:bg-white",
            card.isStarred ? "border-amber-200" : "border-slate-200"
          )}
        >
          <Star
            className={cn("h-4 w-4", card.isStarred ? "fill-amber-400" : "")}
          />
          {card.isStarred ? "Starred" : "Star"}
        </button>
      </div>

      <button
        onClick={() => setFlipped((v) => !v)}
        className="w-full text-left rounded-2xl border border-slate-200/60 bg-white/80 backdrop-blur-xl shadow-xl shadow-slate-200/50 p-6 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-300"
      >
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
          {flipped ? "Answer" : "Question"} (click to flip)
        </p>
        <p className="text-lg font-medium text-slate-900 leading-relaxed">
          {flipped ? card.back : card.front}
        </p>
      </button>
    </div>
  );
}

export default function FlashcardPage() {
  const params = useParams<{ documentId: string }>();
  const documentId = params?.documentId ?? "demo-doc";

  // UI-only demo data
  const initialCards = useMemo<Card[]>(
    () => [
      {
        id: "c1",
        front: "What is middleware in Express?",
        back: "A function that runs between the request and response, used for auth, parsing, logging, etc.",
        isStarred: true,
      },
      {
        id: "c2",
        front: "What does HTTP 404 mean?",
        back: "Not Found — the server can’t find the requested resource.",
      },
      {
        id: "c3",
        front: "What is a React prop?",
        back: "An input passed into a component to configure how it renders.",
      },
    ],
    []
  );

  const [flashcards, setFlashcards] = useState<Card[]>(initialCards);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const hasCards = flashcards.length > 0;
  const currentCard = hasCards ? flashcards[currentCardIndex] : null;

  const handleGenerateClick = () => {
    // UI-only: just pretend it generated by resetting sample cards
    setFlashcards(initialCards);
    setCurrentCardIndex(0);
  };

  const handleNext = () => {
    if (!hasCards) return;
    setCurrentCardIndex((i) => (i + 1) % flashcards.length);
  };

  const handlePrev = () => {
    if (!hasCards) return;
    setCurrentCardIndex((i) => (i - 1 + flashcards.length) % flashcards.length);
  };

  const handleToggleStar = (id: string) => {
    setFlashcards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isStarred: !c.isStarred } : c))
    );
  };

  const handleDeleteSet = () => {
    // UI-only: delete all
    setFlashcards([]);
    setCurrentCardIndex(0);
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-[length:16px_16px] opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-6">
        {/* Back link */}
        <div className="mb-4">
          <Link
            href={`/documents/${documentId}`}
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Document
          </Link>
        </div>

        <PageHeader title="Flashcards">
          {hasCards ? (
            <PillButton onClick={() => setIsDeleteModalOpen(true)}>
              <Trash2 className="h-4 w-4" />
              Delete Set
            </PillButton>
          ) : (
            <PillButton variant="primary" onClick={handleGenerateClick}>
              <Plus className="h-4 w-4" />
              Generate Flashcards
            </PillButton>
          )}
        </PageHeader>

        {/* Content */}
        {!hasCards ? (
          <EmptyState
            title="No Flashcards Yet"
            description="Generate flashcards from your document to start learning."
          />
        ) : (
          <div className="flex flex-col items-center space-y-6">
            <div className="w-full max-w-md">
              {currentCard ? (
                <Flashcard card={currentCard} onToggleStar={handleToggleStar} />
              ) : null}
            </div>

            <div className="flex items-center gap-4">
              <PillButton
                onClick={handlePrev}
                variant="secondary"
                disabled={flashcards.length <= 1}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </PillButton>

              <span className="text-sm text-slate-600">
                {currentCardIndex + 1} / {flashcards.length}
              </span>

              <PillButton
                onClick={handleNext}
                variant="secondary"
                disabled={flashcards.length <= 1}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </PillButton>
            </div>
          </div>
        )}

        {/* Delete modal */}
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          title="Confirm Delete Flashcard Set"
        >
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Are you sure you want to delete all flashcards for this document?
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-2 pt-2">
              <PillButton
                type="button"
                variant="secondary"
                onClick={() => setIsDeleteModalOpen(false)}
              >
                Cancel
              </PillButton>

              <PillButton variant="danger" onClick={handleDeleteSet}>
                Delete
              </PillButton>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}