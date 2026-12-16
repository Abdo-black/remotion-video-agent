import "./style/fonts";
import React from "react";
import { AbsoluteFill, Composition, interpolate, useCurrentFrame } from "remotion";
import { SS, SS_COLORS } from "./ssplus/tokens";
import {
  ChapterCard,
  DayTitle,
  FinaleTitle,
  KineticLabel,
  ProgressLine,
  SceneBG,
  StageFrame,
  StageLamps,
  StatRow,
  StickActor,
  TypewriterLabel,
  VersusCounter,
} from "./ssplus/kit";
import {
  DoubtGiant,
  DreamBoulder,
  GoalFlag,
  KickBurst,
  LeaderLabel,
  MountainRange,
  PersistenceGiant,
  SlopeTrail,
  StickCast,
  SunriseBurst,
  WorldCamera,
  WorldSky,
} from "./ssplus/kit.world";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const StageDemo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: SS_COLORS.ink }}>
      {frame < 206 ? (
        <>
          <SceneBG />
          <StageLamps delay={4} />
          <StageFrame delay={2} />
          <StickActor pose="hang" barY={SS.stage.frameTop + 4} x={268} delay={12} phase={0} />
          <StickActor pose="hang" barY={SS.stage.frameTop + 4} x={540} delay={16} phase={40} />
          <StickActor pose="hang" barY={SS.stage.frameTop + 4} x={812} delay={20} phase={80} />
          <DayTitle day={1} delay={4} />
          <StatRow
            delay={10}
            stats={[
              { label: "الحماس", value: 2 },
              { label: "المزاج", value: 1 },
              { label: "العادة", value: 1, critical: true },
            ]}
          />
          <TypewriterLabel text="مزاجي اليوم عالي" accent="عالي" top={676} delay={26} outAt={88} />
          <KineticLabel text="خليها عادة يومية" accent="عادة" top={676} delay={94} outAt={140} size={50} />
        </>
      ) : (
        <>
          <SceneBG />
          <StageLamps delay={200} />
          <StageFrame delay={198} />
          <StickActor pose="sitPhone" x={540} scale={1.95} baseline={1400} delay={206} />
          <DayTitle day={30} delay={204} />
          <StatRow
            delay={210}
            countDuration={34}
            prevStats={[
              { label: "الحماس", value: 2 },
              { label: "المزاج", value: 1 },
              { label: "العادة", value: 1, critical: true },
            ]}
            stats={[
              { label: "الحماس", value: 4 },
              { label: "المزاج", value: 2 },
              { label: "العادة", value: 3, critical: true },
            ]}
          />
          <TypewriterLabel text="التكرار هو اللي يبني العادة" accent="يبني" top={690} delay={232} />
        </>
      )}
      <ChapterCard text="بعد 30 يومًا" delay={146} duration={63} />
      <ProgressLine />
    </AbsoluteFill>
  );
};

const WorldDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const dawn = interpolate(frame, [232, 298], [0, 1], CLAMP);
  return (
    <AbsoluteFill style={{ backgroundColor: SS_COLORS.nightDeep }}>
      <WorldCamera pushTo={1.04} pushDuration={420} shakeAt={202}>
        <WorldSky dawn={dawn} />
        <MountainRange />
        <SlopeTrail delay={4} />
        <GoalFlag delay={14} />
        <DreamBoulder delay={10} />
        <StickCast count={7} delay={16} />
        <DoubtGiant delay={84} />
        <PersistenceGiant delay={120} pulseAt={[160, 193]} />
        <KickBurst at={202} size={110} />
        <SunriseBurst delay={232} duration={66} />
        <LeaderLabel text="أنت" x={126} y={1010} toX={118} toY={1128} delay={40} outAt={225} />
        <LeaderLabel text="حلمك" x={330} y={906} toX={330} toY={988} delay={54} outAt={100} />
        <LeaderLabel text="الشك" x={748} y={640} toX={600} toY={760} delay={92} accent outAt={225} />
        <LeaderLabel text="الاستمرارية" x={310} y={596} toX={392} toY={724} delay={128} accent outAt={225} />
      </WorldCamera>
      {frame < 168 ? (
        <VersusCounter right={7} left={7} delay={4} outAt={148} />
      ) : (
        <VersusCounter right={373} left={5} fromRight={7} fromLeft={7} delay={148} duration={44} pulseAt={[204, 237]} outAt={240} />
      )}
      <FinaleTitle
        outline
        top={SS.world.finaleTop}
        size={SS.world.finaleSize}
        delay={262}
        lines={[{ text: "الشك بالنفس كبير..." }, { text: "لكن الاستمرارية أكبر", accent: true }]}
      />
      <ProgressLine />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SSPlus-StageDemo" component={StageDemo} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="SSPlus-WorldDemo" component={WorldDemo} durationInFrames={420} fps={30} width={1080} height={1920} />
  </>
);
