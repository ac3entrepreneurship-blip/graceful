"use client";

function HouseholdVisual() {
  return (
    <div className="question-scene household-scene">
      <div className="house-outline">
        <div className="house-roof" />
        <div className="house-body">
          <div className="house-window window-one" />
          <div className="house-window window-two" />
          <div className="house-door" />
        </div>
      </div>

      <div className="person person-one" />
      <div className="person person-two" />
      <div className="person person-three" />
      <div className="person person-four" />

      <div className="scene-label">
        THE PEOPLE
      </div>
    </div>
  );
}

function PetsVisual() {
  return (
    <div className="question-scene">
      <div className="pet-circle">
        <span>✦</span>
      </div>

      <div className="scene-label">
        COMPANIONS
      </div>
    </div>
  );
}

function ArchitectureVisual() {
  return (
    <div className="question-scene">
      <div className="architecture-building">
        <div />
        <div />
        <div />
        <div />
      </div>

      <div className="scene-label">
        ARCHITECTURE
      </div>
    </div>
  );
}

function LifestyleVisual() {
  return (
    <div className="question-scene">
      <div className="lifestyle-circle" />
      <div className="lifestyle-line" />
      <div className="lifestyle-line lifestyle-line-two" />

      <div className="scene-label">
        YOUR LIFE
      </div>
    </div>
  );
}

function EntertainingVisual() {
  return (
    <div className="question-scene">
      <div className="dining-table" />

      <div className="dining-chair chair-one" />
      <div className="dining-chair chair-two" />
      <div className="dining-chair chair-three" />
      <div className="dining-chair chair-four" />

      <div className="scene-label">
        GATHER
      </div>
    </div>
  );
}

function WorkVisual() {
  return (
    <div className="question-scene">
      <div className="desk" />
      <div className="desk-chair" />
      <div className="desk-lamp" />
      <div className="desk-window" />

      <div className="scene-label">
        WORK
      </div>
    </div>
  );
}

function BudgetVisual() {
  return (
    <div className="question-scene">
      <div className="material material-one" />
      <div className="material material-two" />
      <div className="material material-three" />

      <div className="scene-label">
        INVESTMENT
      </div>
    </div>
  );
}

function RoomVisual() {
  return (
    <div className="question-scene">
      <div className="room-floor" />
      <div className="room-wall" />
      <div className="room-window" />
      <div className="room-sofa" />

      <div className="scene-label">
        YOUR SPACE
      </div>
    </div>
  );
}

export default function QuestionVisual({ questionKey }) {
  switch (questionKey) {
    case "household":
      return <HouseholdVisual />;

    case "pets":
      return <PetsVisual />;

    case "architecture":
      return <ArchitectureVisual />;

    case "entertaining":
      return <EntertainingVisual />;

    case "work":
    case "wfh":
      return <WorkVisual />;

    case "maintenance":
      return <LifestyleVisual />;

    case "budget":
      return <BudgetVisual />;

    case "room":
      return <RoomVisual />;

    default:
      return <LifestyleVisual />;
  }
}