import svgPaths from "./svg-dwniz4c7ue";
import { imgGroup } from "./svg-vtiye";

function Group() {
  return (
    <div className="absolute inset-[73.33%_-5.56%_-3.67%_-5.56%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[4.667px_-36.167px] mask-size-[39.667px_46.667px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <div className="absolute inset-[-17.91%_-5.63%_-17.31%_-5.63%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 51.9179 20.5084">
          <g id="Group">
            <path d={svgPaths.p20687500} id="Vector" stroke="var(--stroke-0, #1C1A17)" strokeLinecap="round" strokeWidth="5.25" />
            <path d={svgPaths.p247e2900} id="Vector_2" stroke="var(--stroke-0, #1C1A17)" strokeLinecap="round" strokeWidth="5.25" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[1%_0_5.67%_5.56%]" data-name="Clip path group">
      <Group />
    </div>
  );
}

function Span() {
  return (
    <div className="h-[38.39px] relative shrink-0 w-[59.56px]" data-name="span">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['DM_Sans:Bold',sans-serif] font-bold justify-center leading-[0] left-0 text-[#1c1a17] text-[24px] top-[18.5px] tracking-[-0.96px] w-[61.164px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        <p className="leading-[38.4px]">invoq</p>
      </div>
    </div>
  );
}

export default function Div() {
  return (
    <div className="content-stretch flex gap-[14px] items-center relative size-full" data-name="div">
      <div className="h-[50px] overflow-clip relative shrink-0 w-[42px]" data-name="Component 1">
        <div className="absolute inset-[1%_0_5.67%_5.56%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.6667 46.6667">
            <path d={svgPaths.p26d94800} fill="var(--fill-0, #EB621A)" id="Vector" />
          </svg>
        </div>
        <div className="absolute bottom-[78%] left-3/4 right-0 top-[1%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
            <path d="M0 0L10.5 10.5H0V0Z" fill="var(--fill-0, black)" fillOpacity="0.22" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[38.33%_19.44%_54.67%_19.44%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.6667 3.5">
            <path d={svgPaths.p25c3a500} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[52.33%_19.44%_40.67%_19.44%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.6667 3.5">
            <path d={svgPaths.p25c3a500} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[66.33%_36.11%_26.67%_19.44%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.6667 3.5">
            <path d={svgPaths.p38dd7270} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
        <ClipPathGroup />
      </div>
      <Span />
    </div>
  );
}