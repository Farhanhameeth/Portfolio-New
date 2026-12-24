import type { DemoName } from './Demos';

export interface GalleryItem {
  /** Used in links, e.g. /components#mic-button */
  id: string;
  name: string;
  /** One line on what to notice. */
  note: string;
  /** Key from the `demos` list in Demos.tsx. */
  demo: DemoName;
  /** Shown on the back of the tile. */
  code: string;
}

/** Everything on /components, in order. Numbers and totals are worked out from these lists. */
export const aiComponents: GalleryItem[] = [
  {
    id: 'mic-button',
    name: 'Mic button',
    note: 'Your voice starts at the middle bar and ripples outward.',
    demo: 'mic',
    code: `import { MicButton, useMicrophone } from 'craft-ui';

function Recorder() {
  const mic = useMicrophone();
  return (
    <MicButton
      recording={mic.stream !== null}
      stream={mic.stream}
      onClick={() => (mic.stream ? mic.stop() : mic.start())}
    />
  );
}`,
  },
  {
    id: 'thinking-state',
    name: 'Thinking state',
    note: 'Each step rolls the last one away. The dots gather into a tick.',
    demo: 'thinking',
    code: `import { ThinkingState } from 'craft-ui';

function Status({ step, finished }: { step: string; finished: boolean }) {
  return (
    <ThinkingState
      status={finished ? 'done' : 'thinking'}
      label={step}
      doneLabel={(seconds) => \`Done in \${seconds}s\`}
    />
  );
}`,
  },
  {
    id: 'stream-text',
    name: 'Stream text',
    note: 'Bursty model output, smoothed into whole words.',
    demo: 'stream',
    code: `import { StreamText } from 'craft-ui';

// Pass the whole answer each time it grows.
function Answer({ text, finished }: { text: string; finished: boolean }) {
  return <StreamText text={text} streaming={!finished} speed={55} />;
}`,
  },
];

export const everydayComponents: GalleryItem[] = [
  {
    id: 'flip-card',
    name: 'Flip card',
    note: 'It turns away from the side you press. Every tile here is one.',
    demo: 'flip',
    code: `import { FlipCard } from 'craft-ui';

// Any element with data-flip turns the card.
// The front sets its size.
function Flashcard() {
  return (
    <FlipCard
      front={
        <div>
          Largest planet?
          <button data-flip>Show answer</button>
        </div>
      }
      back={
        <div>
          Jupiter
          <button data-flip>Back</button>
        </div>
      }
    />
  );
}`,
  },
  {
    id: 'reorder-list',
    name: 'Reorder list',
    note: 'Drag a handle and the rows part. Arrow keys work too.',
    demo: 'reorder',
    code: `import { useState } from 'react';
import { ReorderList } from 'craft-ui';

function Tasks() {
  const [tasks, setTasks] = useState(['Design', 'Build', 'Ship']);
  return (
    <ReorderList
      items={tasks}
      onReorder={setTasks}
      getKey={(task) => task}
      getLabel={(task) => task}
      renderItem={(task) => task}
    />
  );
}`,
  },
  {
    id: 'step-tracker',
    name: 'Step tracker',
    note: 'Skip to the end and every step completes in turn.',
    demo: 'steps',
    code: `import { StepTracker } from 'craft-ui';

const steps = [{ label: 'Cart' }, { label: 'Payment' }, { label: 'Done' }];

function Checkout({ current }: { current: number }) {
  return <StepTracker steps={steps} current={current} />;
}`,
  },
  {
    id: 'toggle-squash',
    name: 'Toggle squash',
    note: 'The leading edge moves first, so the thumb stretches.',
    demo: 'toggle',
    code: `import { useState } from 'react';
import { ToggleSquash } from 'craft-ui';

function Setting() {
  const [on, setOn] = useState(true);
  return <ToggleSquash checked={on} onCheckedChange={setOn} aria-label="Notifications" />;
}`,
  },
  {
    id: 'hold-to-confirm',
    name: 'Hold to confirm',
    note: 'Let go early and it drains.',
    demo: 'hold',
    code: `import { HoldToConfirm } from 'craft-ui';

function DeleteButton({ onDelete }: { onDelete: () => void }) {
  return (
    <HoldToConfirm duration={1400} confirmedLabel="Deleted" onConfirm={onDelete}>
      Hold to delete
    </HoldToConfirm>
  );
}`,
  },
  {
    id: 'magnetic-button',
    name: 'Magnetic button',
    note: 'Leans toward a nearby mouse. Stays still on touch screens.',
    demo: 'magnetic',
    code: `import { MagneticButton } from 'craft-ui';

function CallToAction({ onStart }: { onStart: () => void }) {
  return (
    <MagneticButton radius={60} strength={0.25} onClick={onStart}>
      Get started
    </MagneticButton>
  );
}`,
  },
  {
    id: 'tab-pill',
    name: 'Tab pill',
    note: 'One pill glides between options.',
    demo: 'tabs',
    code: `import { useState } from 'react';
import { TabPill } from 'craft-ui';

const options = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
];

function Range() {
  const [range, setRange] = useState('day');
  return <TabPill aria-label="Range" options={options} value={range} onValueChange={setRange} />;
}`,
  },
  {
    id: 'skeleton-handoff',
    name: 'Skeleton handoff',
    note: 'Content resolves in order, with no layout jump.',
    demo: 'skeleton',
    code: `import { SkeletonHandoff, SkeletonItem } from 'craft-ui';

function Post({ post }: { post?: { image: string; summary: string } }) {
  return (
    <SkeletonHandoff loading={!post}>
      <SkeletonItem order={0} height={180} radius={12}>
        <img src={post?.image} alt="" />
      </SkeletonItem>
      <SkeletonItem order={1} lines={2}>
        {post?.summary}
      </SkeletonItem>
    </SkeletonHandoff>
  );
}`,
  },
  {
    id: 'button-to-progress',
    name: 'Button to progress',
    note: 'The button flattens into its own progress bar.',
    demo: 'progress',
    code: `import { ButtonProgress, type ButtonProgressStatus } from 'craft-ui';

interface Props {
  status: ButtonProgressStatus; // 'idle' | 'progress' | 'done'
  percent: number;
  onUpload: () => void;
  onOpen: () => void;
}

function Upload({ status, percent, onUpload, onOpen }: Props) {
  return (
    <ButtonProgress
      status={status}
      progress={percent}
      label="Upload"
      doneLabel="Open file"
      onStart={onUpload}
      onDone={onOpen}
    />
  );
}`,
  },
  {
    id: 'origin-menu',
    name: 'Origin menu',
    note: 'Grows out of its button, toward the free space.',
    demo: 'menu',
    code: `import { OriginMenu } from 'craft-ui';

function RowMenu({ onRename, onDelete }: { onRename: () => void; onDelete: () => void }) {
  return (
    <OriginMenu
      label="File options"
      items={[
        { label: 'Rename', onSelect: onRename },
        { label: 'Delete', onSelect: onDelete, danger: true },
      ]}
    />
  );
}`,
  },
  {
    id: 'search-expand',
    name: 'Search expand',
    note: 'Tap the icon. Leave it empty and it folds away.',
    demo: 'search',
    code: `import { SearchExpand } from 'craft-ui';

// Opens with Cmd+K or Ctrl+K too. Pass hotkey={false} to turn that off.
function Search({ onSearch }: { onSearch: (query: string) => void }) {
  return <SearchExpand placeholder="Search products" width={280} onSearch={onSearch} />;
}`,
  },
  {
    id: 'velocity-slider',
    name: 'Velocity slider',
    note: 'Drag fast. The bubble lags, then swings upright.',
    demo: 'slider',
    code: `import { useState } from 'react';
import { VelocitySlider } from 'craft-ui';

function Volume() {
  const [volume, setVolume] = useState(40);
  return (
    <VelocitySlider
      aria-label="Volume"
      value={volume}
      onValueChange={setVolume}
      format={(value) => \`\${value}%\`}
    />
  );
}`,
  },
  {
    id: 'liquid-heart',
    name: 'Liquid heart',
    note: 'Tap to fill, tap again to drain.',
    demo: 'heart',
    code: `import { useState } from 'react';
import { LiquidHeart } from 'craft-ui';

function Like() {
  const [liked, setLiked] = useState(false);
  return <LiquidHeart liked={liked} onLikedChange={setLiked} size={40} />;
}`,
  },
];
