// Live demos for /components. Add a new one to the `demos` list at the bottom, then
// describe it in gallery.ts.
import { useEffect, useRef, useState } from 'react';
import {
  ButtonProgress,
  FlipCard,
  HoldToConfirm,
  LiquidHeart,
  MagneticButton,
  MicButton,
  OriginMenu,
  ReorderList,
  SearchExpand,
  SkeletonHandoff,
  SkeletonItem,
  StepTracker,
  StreamText,
  TabPill,
  ThinkingState,
  ToggleSquash,
  VelocitySlider,
  useMicrophone,
  type ButtonProgressStatus,
} from 'craft-ui';

function MicDemo() {
  const mic = useMicrophone();
  const [on, setOn] = useState(false);
  const [level, setLevel] = useState(0);
  // Without a microphone, play back something speech-shaped instead.
  const fake = on && mic.error !== null;

  useEffect(() => {
    if (!fake) return;
    const timer = setInterval(() => {
      const s = performance.now() / 1000;
      const speaking = Math.sin(s * 1.7) > -0.55 ? 1 : 0;
      setLevel(speaking * (0.35 + 0.35 * Math.sin(s * 13) + 0.3 * Math.random()));
    }, 50);
    return () => clearInterval(timer);
  }, [fake]);

  return (
    <div className="demo demo-mic">
      <MicButton
        size={76}
        recording={on}
        stream={mic.stream}
        level={level}
        onClick={() => {
          if (on) mic.stop();
          else mic.start();
          setOn(!on);
        }}
      />
      <span className="demo-note">
        {fake ? 'No microphone, so this is a simulated voice' : on ? 'Listening. Nothing is recorded.' : 'Tap to talk'}
      </span>
    </div>
  );
}

const WORK = ['Reading your request', 'Searching the catalogue', 'Comparing prices'];

function ThinkingDemo() {
  const [step, setStep] = useState(0);
  const done = step >= WORK.length;
  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setStep(step + 1), 1900);
    return () => clearTimeout(timer);
  }, [step, done]);
  return (
    <div className="demo">
      <ThinkingState status={done ? 'done' : 'thinking'} label={WORK[Math.min(step, WORK.length - 1)]} />
      <button type="button" className="demo-link link" onClick={() => setStep(0)}>
        Run again
      </button>
    </div>
  );
}

const ANSWER =
  'Models send text in bursts: nothing, then a clump, then nothing again. This holds a small buffer and lets words out at an even pace, speeding up only when it falls behind.';

function Stream() {
  const [text, setText] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    let at = 0;
    const burst = () => {
      at = Math.min(ANSWER.length, at + 8 + Math.floor(Math.random() * 45));
      setText(ANSWER.slice(0, at));
      if (at < ANSWER.length) timer.current = setTimeout(burst, 120 + Math.random() * 700);
    };
    timer.current = setTimeout(burst, 400);
    return () => clearTimeout(timer.current);
  }, []);
  return <StreamText text={text} streaming={text.length < ANSWER.length} className="demo-answer" />;
}

function StreamDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="demo">
      <Stream key={run} />
      <button type="button" className="demo-link link" onClick={() => setRun(run + 1)}>
        Stream again
      </button>
    </div>
  );
}

function ReorderDemo() {
  const [items, setItems] = useState(['Design', 'Frontend', 'Backend', 'Infrastructure']);
  return (
    <ReorderList
      aria-label="Disciplines"
      items={items}
      onReorder={setItems}
      getKey={(item) => item}
      getLabel={(item) => item}
      renderItem={(item) => item}
    />
  );
}

const STEPS = [{ label: 'Plan' }, { label: 'Build' }, { label: 'Test' }, { label: 'Ship' }];

function StepsDemo() {
  const [current, setCurrent] = useState(1);
  const finished = current === STEPS.length;
  return (
    <div className="demo">
      <StepTracker steps={STEPS} current={current} />
      <div>
        <button type="button" className="demo-link link" onClick={() => setCurrent(Math.max(0, current - 1))}>
          Back
        </button>
        <button type="button" className="demo-link link" onClick={() => setCurrent(Math.min(STEPS.length, current + 1))}>
          Next
        </button>
        <button type="button" className="demo-link link" onClick={() => setCurrent(finished ? 0 : STEPS.length)}>
          {finished ? 'Reset' : 'Skip to end'}
        </button>
      </div>
    </div>
  );
}

function HoldDemo() {
  return <HoldToConfirm confirmedLabel="Deleted">Hold to delete</HoldToConfirm>;
}

function TabsDemo() {
  return (
    <TabPill aria-label="Range" options={['Day', 'Week', 'Month', 'Year'].map((label) => ({ value: label, label }))} />
  );
}

function SkeletonDemo() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, [loading]);
  return (
    <div className="demo">
      <SkeletonHandoff loading={loading} className="demo-card">
        <SkeletonItem order={0} height={96} radius={6}>
          <div className="demo-art" />
        </SkeletonItem>
        <div className="demo-byline">
          <SkeletonItem order={1} height={32} radius="50%">
            <div className="demo-face" />
          </SkeletonItem>
          <SkeletonItem order={2} lines={1} width="70%">
            Paper lantern
          </SkeletonItem>
        </div>
        <SkeletonItem order={3} lines={2}>
          Folded by hand, lit from within, and packs flat.
        </SkeletonItem>
      </SkeletonHandoff>
      <button type="button" className="demo-link link" onClick={() => setLoading(true)}>
        Load again
      </button>
    </div>
  );
}

function ProgressDemo() {
  const [status, setStatus] = useState<ButtonProgressStatus>('idle');
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (status !== 'progress') return;
    const timer = setInterval(() => setProgress((p) => Math.min(100, p + 4 + Math.random() * 9)), 160);
    return () => clearInterval(timer);
  }, [status]);
  useEffect(() => {
    if (status !== 'progress' || progress < 100) return;
    const timer = setTimeout(() => setStatus('done'), 350);
    return () => clearTimeout(timer);
  }, [status, progress]);
  return (
    <ButtonProgress
      status={status}
      progress={progress}
      onStart={() => {
        setProgress(0);
        setStatus('progress');
      }}
      onDone={() => setStatus('idle')}
    />
  );
}

const ToggleDemo = () => <ToggleSquash defaultChecked aria-label="Demo switch" />;

const MagneticDemo = () => <MagneticButton>Come closer</MagneticButton>;

const MenuDemo = () => (
  <OriginMenu
    items={[{ label: 'Rename' }, { label: 'Duplicate' }, { label: 'Share link' }, { label: 'Delete', danger: true }]}
  />
);

// The site's command palette already owns Cmd+K.
const SearchDemo = () => <SearchExpand placeholder="Search products" width={260} hotkey={false} />;

const SliderDemo = () => <VelocitySlider aria-label="Demo slider" />;

const HeartDemo = () => <LiquidHeart size={84} />;

const FlipDemo = () => (
  <FlipCard
    className="demo-flash"
    front={
      <div className="demo-flash__side">
        <strong>Largest planet?</strong>
        <button type="button" className="demo-link" data-flip>
          Show answer
        </button>
      </div>
    }
    back={
      <div className="demo-flash__side demo-flash__side--back">
        <strong>Jupiter</strong>
        <button type="button" className="demo-link" data-flip>
          Back
        </button>
      </div>
    }
  />
);

const demos = {
  mic: MicDemo,
  thinking: ThinkingDemo,
  stream: StreamDemo,
  reorder: ReorderDemo,
  steps: StepsDemo,
  flip: FlipDemo,
  toggle: ToggleDemo,
  hold: HoldDemo,
  magnetic: MagneticDemo,
  tabs: TabsDemo,
  skeleton: SkeletonDemo,
  progress: ProgressDemo,
  menu: MenuDemo,
  search: SearchDemo,
  slider: SliderDemo,
  heart: HeartDemo,
};

export type DemoName = keyof typeof demos;

export default function Demo({ name }: { name: DemoName }) {
  const Component = demos[name];
  return <Component />;
}
