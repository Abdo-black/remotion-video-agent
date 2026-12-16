import React from "react";
import {
  AbsoluteFill,
  Img,
  Interactive,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../timing";
import { drift, progress, push, rise } from "../../style/motion";
import { theme } from "../../style/theme";
import { P } from "../../components/ui";
import { COMMENT_SCALE, type CommentItem } from "../data";
import { ar } from "../timing";

/**
 * مشهد تعليق — سكرين شوت حقيقي + الرد.
 *
 * الرتم: الكارت بيطلع (Rise) → الخط بيترسم (Draw) → الرد بيتكشف (Wipe).
 * مفيش أكتر من ٣ عناصر على الشاشة: اللابل · الكارت · الرد.
 */

type Props = {
  item: CommentItem;
  total: number;
  /** تأخير الدخول لو المشهد محتاج يتأخر شوية */
  delay?: number;
};

const REPLY_SIZE = 60;

export const CommentScene: React.FC<Props> = ({ item, total, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const w = item.nativeW * COMMENT_SCALE;
  const h = item.nativeH * COMMENT_SCALE;

  const enter = rise(frame, 2 + delay, { y: 34, blur: 9, scaleFrom: 0.965 });
  const line = progress(frame, 20 + delay, 18);
  const replyIn = progress(frame, 30 + delay, 22);

  const zoom = push(frame, durationInFrames, 1, 1.1);

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingTop: theme.canvas.safeArea.top,
        paddingBottom: theme.canvas.safeArea.bottom,
        paddingLeft: theme.canvas.safeArea.sides,
        paddingRight: theme.canvas.safeArea.sides,
      }}
      dir="rtl"
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateY(${drift(frame, 4, 140)}px)`,
        }}
      >
        {/* اللابل */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 30,
            fontFamily: theme.typography.families.arabic,
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: "0.10em",
            color: P.textMuted,
            ...rise(frame, delay, { y: 12, blur: 4, scaleFrom: 1, duration: 16 }),
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 10,
              height: 10,
              borderRadius: 999,
              background: BRAND.accent,
              boxShadow: `0 0 16px ${BRAND.accent}`,
            }}
          />
          <Interactive.Span name="comment-label">
            {`التعليق ${ar(item.index)} / ${ar(total)}`}
          </Interactive.Span>
        </div>

        {/* كارت السكرين شوت */}
        <div style={{ ...enter, transformOrigin: "50% 50%" }}>
          <div
            style={{
              width: w,
              height: h,
              borderRadius: 20,
              overflow: "hidden",
              background: "#FFFFFF",
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: `0 40px 90px -40px rgba(0,0,0,0.85), 0 0 70px ${BRAND.accent}14`,
              transform: `scale(${zoom})`,
            }}
          >
            <Img
              src={staticFile(item.img)}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
        </div>

        {/* الوصلة */}
        <div
          style={{
            position: "relative",
            width: 3,
            height: 62,
            marginTop: 18,
            marginBottom: 18,
            borderRadius: 999,
            background: `linear-gradient(180deg, ${BRAND.accent}00 0%, ${BRAND.accent} 55%, ${BRAND.accent} 100%)`,
            transform: `scaleY(${line})`,
            transformOrigin: "top center",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: -7,
              width: 12,
              height: 12,
              marginLeft: -6,
              borderRadius: 999,
              background: BRAND.accent,
              boxShadow: `0 0 18px ${BRAND.accent}`,
              opacity: line,
            }}
          />
        </div>

        {/* الرد */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            maxWidth: 940,
            opacity: replyIn,
            transform: `translateY(${(1 - replyIn) * 22}px)`,
            filter: replyIn < 0.99 ? `blur(${(1 - replyIn) * 7}px)` : undefined,
          }}
        >
          <div
            style={{
              fontFamily: theme.typography.families.arabic,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: BRAND.accent,
              opacity: 0.9,
            }}
          >
            رَدّي
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "stretch",
              gap: 20,
              maxWidth: 940,
            }}
          >
            <div
              style={{
                width: 6,
                borderRadius: 999,
                background: BRAND.accent,
                boxShadow: `0 0 24px ${BRAND.accent}88`,
                opacity: 0.9,
                transform: `scaleY(${replyIn})`,
              }}
            />
            <Interactive.Div
              name={`reply-${item.index}`}
              style={{
                fontFamily: theme.typography.families.arabic,
                fontSize: REPLY_SIZE,
                fontWeight: 700,
                lineHeight: 1.26,
                letterSpacing: "-0.01em",
                color: P.text,
                textAlign: "right",
                maxWidth: 900,
                textWrap: "balance",
              }}
            >
              {item.reply}
            </Interactive.Div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
