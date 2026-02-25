import svgPaths from "./svg-tgxfuf8hd5";
import imgPattern from "figma:asset/e03a13e2d30960a6755a3141451ae1ae3939f3ce.png";

function TokenName() {
  return (
    <div className="flex-[1_0_0] h-full max-w-[320px] min-h-px min-w-px relative" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Varela:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
            <p className="leading-[24px] whitespace-pre-wrap">Token</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sun() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Sun">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_9860)" id="Sun">
          <path d={svgPaths.p3ef8dd80} fill="var(--fill-0, black)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_9860">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function TokenPreviewLightMode() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <Sun />
        <div className="flex flex-col font-['Varela:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
          <p className="leading-[24px]">Light Mode</p>
        </div>
      </div>
    </div>
  );
}

function MoonStarsFill() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="MoonStarsFill">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_1_9871)" id="MoonStarsFill">
          <path d={svgPaths.p131ef780} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p3f6fbd00} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_9871">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function TokenPreviewDarkMode() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <MoonStarsFill />
        <div className="flex flex-col font-['Varela:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">
          <p className="leading-[24px]">Dark Mode</p>
        </div>
      </div>
    </div>
  );
}

function Tokencard() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TokenName />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#f8f9fa] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[16px] relative w-full">
          <div className="flex flex-col font-['Varela:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
            <p className="leading-[24px]">Surface/Background</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TokenName1() {
  return (
    <div className="flex-[1_0_0] h-full max-w-[320px] min-h-px min-w-px relative" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
            <p className="leading-[24px] whitespace-pre-wrap">bg-primary-subtle</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#cce0fe] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">primary/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode1() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch />
        <TokenValue />
      </div>
    </div>
  );
}

function TokenSwatch1() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#94b3e1] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue1() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">primary/dark/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode1() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch1 />
        <TokenValue1 />
      </div>
    </div>
  );
}

function Tokencard1() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TokenName1 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode1 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode1 />
      </div>
    </div>
  );
}

function TokenName2() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-primary-main</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch2() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#0766f1] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue2() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">primary/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode2() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch2 />
        <TokenValue2 />
      </div>
    </div>
  );
}

function TokenSwatch3() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#336ab9] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue3() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">primary/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode2() {
  return (
    <div className="bg-[#292929] flex-[1_0_0] h-full max-w-[280px] min-h-px min-w-px relative" data-name="tokenPreview (dark mode)">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-[transparent] border-b border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
          <TokenSwatch3 />
          <TokenValue3 />
        </div>
      </div>
    </div>
  );
}

function Tokencard2() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName2 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode2 />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TokenPreviewDarkMode2 />
      </div>
    </div>
  );
}

function TokenName3() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-secondary-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch4() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#f8dff8] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue4() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">secondary/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode3() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch4 />
        <TokenValue4 />
      </div>
    </div>
  );
}

function TokenSwatch5() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#ebd1eb] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue5() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">secondary/dark/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode3() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch5 />
        <TokenValue5 />
      </div>
    </div>
  );
}

function Tokencard3() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName3 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode3 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode3 />
      </div>
    </div>
  );
}

function TokenName4() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-secondary-main</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch6() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#dc5ddc] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue6() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">secondary/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode4() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch6 />
        <TokenValue6 />
      </div>
    </div>
  );
}

function TokenSwatch7() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#d7a4d7] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue7() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">secondary/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode4() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch7 />
        <TokenValue7 />
      </div>
    </div>
  );
}

function Tokencard4() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName4 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode4 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode4 />
      </div>
    </div>
  );
}

function TokenName5() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-success-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch8() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e6f4ef] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue8() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">success/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode5() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch8 />
        <TokenValue8 />
      </div>
    </div>
  );
}

function TokenSwatch9() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#9ee7cf] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue9() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">success/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode5() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch9 />
        <TokenValue9 />
      </div>
    </div>
  );
}

function Tokencard5() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName5 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode5 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode5 />
      </div>
    </div>
  );
}

function TokenName6() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-success</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch10() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#009262] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue10() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">success/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode6() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch10 />
        <TokenValue10 />
      </div>
    </div>
  );
}

function TokenSwatch11() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#1d7558] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue11() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">sucess/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode6() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch11 />
        <TokenValue11 />
      </div>
    </div>
  );
}

function Tokencard6() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName6 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode6 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode6 />
      </div>
    </div>
  );
}

function TokenName7() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-warning-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch12() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#fef8ec] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue12() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">warning/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode7() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch12 />
        <TokenValue12 />
      </div>
    </div>
  );
}

function TokenSwatch13() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#f0e5cc] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue13() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">warning/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode7() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch13 />
        <TokenValue13 />
      </div>
    </div>
  );
}

function Tokencard7() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName7 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode7 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode7 />
      </div>
    </div>
  );
}

function TokenName8() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-warning</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch14() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#f6bd41] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue14() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">warning/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode8() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch14 />
        <TokenValue14 />
      </div>
    </div>
  );
}

function TokenSwatch15() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#d2b065] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue15() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">warning/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode8() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch15 />
        <TokenValue15 />
      </div>
    </div>
  );
}

function Tokencard8() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName8 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode8 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode8 />
      </div>
    </div>
  );
}

function TokenName9() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-error-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch16() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#f7e9e9] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue16() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">error/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode9() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch16 />
        <TokenValue16 />
      </div>
    </div>
  );
}

function TokenSwatch17() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e2b9b7] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue17() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">error/dark/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode9() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch17 />
        <TokenValue17 />
      </div>
    </div>
  );
}

function Tokencard9() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName9 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode9 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode9 />
      </div>
    </div>
  );
}

function TokenName10() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-error</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch18() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#b3251e] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue18() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">error/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode10() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch18 />
        <TokenValue18 />
      </div>
    </div>
  );
}

function TokenSwatch19() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#95403c] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue19() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">error/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode10() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch19 />
        <TokenValue19 />
      </div>
    </div>
  );
}

function Tokencard10() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName10 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode10 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode10 />
      </div>
    </div>
  );
}

function TokenName11() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-info-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch20() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e7f0f5] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue20() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">info/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode11() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch20 />
        <TokenValue20 />
      </div>
    </div>
  );
}

function TokenSwatch21() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#accee2] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue21() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">info/dark/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode11() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch21 />
        <TokenValue21 />
      </div>
    </div>
  );
}

function Tokencard11() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName11 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode11 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode11 />
      </div>
    </div>
  );
}

function TokenName12() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-info</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch22() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#116a9f] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue22() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">info/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode12() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch22 />
        <TokenValue22 />
      </div>
    </div>
  );
}

function TokenSwatch23() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#2d6383] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue23() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">info/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode12() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch23 />
        <TokenValue23 />
      </div>
    </div>
  );
}

function Tokencard12() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName12 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode12 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode12 />
      </div>
    </div>
  );
}

function TokenName13() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-gray-subtle-alpha50</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch24() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #F8F9FA)" fillOpacity="0.5" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue24() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-subtle-alpha50</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode13() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch24 />
        <TokenValue24 />
      </div>
    </div>
  );
}

function TokenSwatch25() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[rgba(226,226,226,0.5)] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue25() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-subtle-alpha50</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode13() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch25 />
        <TokenValue25 />
      </div>
    </div>
  );
}

function Tokencard13() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName13 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode13 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode13 />
      </div>
    </div>
  );
}

function TokenName14() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-gray-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch26() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #F8F9FA)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue26() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode14() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch26 />
        <TokenValue26 />
      </div>
    </div>
  );
}

function TokenSwatch27() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#404040] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue27() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-bold</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode14() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch27 />
        <TokenValue27 />
      </div>
    </div>
  );
}

function Tokencard14() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName14 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode14 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode14 />
      </div>
    </div>
  );
}

function TokenName15() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-gray-soft-alpha50</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch28() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #B3B3B3)" fillOpacity="0.5" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue28() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-soft-alpha50</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode15() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch28 />
        <TokenValue28 />
      </div>
    </div>
  );
}

function TokenSwatch29() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[rgba(176,176,176,0.5)] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue29() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-soft-alpha50</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode15() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch29 />
        <TokenValue29 />
      </div>
    </div>
  );
}

function Tokencard15() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName15 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode15 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode15 />
      </div>
    </div>
  );
}

function TokenName16() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-gray-soft</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch30() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #B3B3B3)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue30() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode16() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch30 />
        <TokenValue30 />
      </div>
    </div>
  );
}

function TokenSwatch31() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#404040] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue31() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-bold</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode16() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch31 />
        <TokenValue31 />
      </div>
    </div>
  );
}

function Tokencard16() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName16 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode16 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode16 />
      </div>
    </div>
  );
}

function TokenName17() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-gray-main</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch32() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #848484)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue32() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode17() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch32 />
        <TokenValue32 />
      </div>
    </div>
  );
}

function TokenSwatch33() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[rgba(226,226,226,0.5)] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue33() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-subtle-alpha50</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode17() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch33 />
        <TokenValue33 />
      </div>
    </div>
  );
}

function Tokencard17() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName17 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode17 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode17 />
      </div>
    </div>
  );
}

function TokenName18() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-gray-bold</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch34() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #525252)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue34() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode18() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch34 />
        <TokenValue34 />
      </div>
    </div>
  );
}

function TokenSwatch35() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e2e2e2] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue35() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode18() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch35 />
        <TokenValue35 />
      </div>
    </div>
  );
}

function Tokencard18() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName18 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode18 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode18 />
      </div>
    </div>
  );
}

function TokenName19() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">bg-gray-strong</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch36() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #2D2D2D)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue36() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-strong</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode19() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch36 />
        <TokenValue36 />
      </div>
    </div>
  );
}

function TokenSwatch37() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e2e2e2] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue37() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode19() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch37 />
        <TokenValue37 />
      </div>
    </div>
  );
}

function Tokencard19() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName19 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode19 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode19 />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Tokencard1 />
      <Tokencard2 />
      <Tokencard3 />
      <Tokencard4 />
      <Tokencard5 />
      <Tokencard6 />
      <Tokencard7 />
      <Tokencard8 />
      <Tokencard9 />
      <Tokencard10 />
      <Tokencard11 />
      <Tokencard12 />
      <Tokencard13 />
      <Tokencard14 />
      <Tokencard15 />
      <Tokencard16 />
      <Tokencard17 />
      <Tokencard18 />
      <Tokencard19 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#f8f9fa] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[16px] relative w-full">
          <div className="flex flex-col font-['Varela:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
            <p className="leading-[24px]">Text</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TokenName20() {
  return (
    <div className="flex-[1_0_0] h-full max-w-[320px] min-h-px min-w-px relative" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
            <p className="leading-[24px] whitespace-pre-wrap">text-primary</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch38() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#0766f1] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue38() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">primary/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode20() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch38 />
        <TokenValue38 />
      </div>
    </div>
  );
}

function TokenSwatch39() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#94b3e1] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue39() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">primary/dark/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode20() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch39 />
        <TokenValue39 />
      </div>
    </div>
  );
}

function Tokencard20() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TokenName20 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode20 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode20 />
      </div>
    </div>
  );
}

function TokenName21() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-secondary</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch40() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#dc5ddc] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue40() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">secondary/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode21() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch40 />
        <TokenValue40 />
      </div>
    </div>
  );
}

function TokenSwatch41() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#d7a4d7] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue41() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">secondary/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode21() {
  return (
    <div className="bg-[#292929] flex-[1_0_0] h-full max-w-[280px] min-h-px min-w-px relative" data-name="tokenPreview (dark mode)">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-[transparent] border-b border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
          <TokenSwatch41 />
          <TokenValue41 />
        </div>
      </div>
    </div>
  );
}

function Tokencard21() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName21 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode21 />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TokenPreviewDarkMode21 />
      </div>
    </div>
  );
}

function TokenName22() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-success</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch42() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#006645] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue42() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">success/light/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode22() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch42 />
        <TokenValue42 />
      </div>
    </div>
  );
}

function TokenSwatch43() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#124635] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue43() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">success/dark/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode22() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch43 />
        <TokenValue43 />
      </div>
    </div>
  );
}

function Tokencard22() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName22 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode22 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode22 />
      </div>
    </div>
  );
}

function TokenName23() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-success-accent</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch44() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#006645] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue44() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">success/light/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode23() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch44 />
        <TokenValue44 />
      </div>
    </div>
  );
}

function TokenSwatch45() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#3dce9f] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue45() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">success/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode23() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch45 />
        <TokenValue45 />
      </div>
    </div>
  );
}

function Tokencard23() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName23 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode23 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode23 />
      </div>
    </div>
  );
}

function TokenName24() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-error</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch46() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#7d1a15] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue46() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">error/light/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode24() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch46 />
        <TokenValue46 />
      </div>
    </div>
  );
}

function TokenSwatch47() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#5a2624] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue47() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">error/dark/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode24() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch47 />
        <TokenValue47 />
      </div>
    </div>
  );
}

function Tokencard24() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName24 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode24 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode24 />
      </div>
    </div>
  );
}

function TokenName25() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-error-accent</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch48() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#b3251e] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue48() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">error/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode25() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch48 />
        <TokenValue48 />
      </div>
    </div>
  );
}

function TokenSwatch49() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#c67470] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue49() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">error/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode25() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch49 />
        <TokenValue49 />
      </div>
    </div>
  );
}

function Tokencard25() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName25 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode25 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode25 />
      </div>
    </div>
  );
}

function TokenName26() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-warning</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch50() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#ac842e] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue50() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">warning/light/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode26() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch50 />
        <TokenValue50 />
      </div>
    </div>
  );
}

function TokenSwatch51() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#90702a] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue51() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">warning/dark/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode26() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch51 />
        <TokenValue51 />
      </div>
    </div>
  );
}

function Tokencard26() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName26 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode26 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode26 />
      </div>
    </div>
  );
}

function TokenName27() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-warning-accent</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch52() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#ac842e] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue52() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">warning/light/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode27() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch52 />
        <TokenValue52 />
      </div>
    </div>
  );
}

function TokenSwatch53() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#d2b065] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue53() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">warning/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode27() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch53 />
        <TokenValue53 />
      </div>
    </div>
  );
}

function Tokencard27() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName27 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode27 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode27 />
      </div>
    </div>
  );
}

function TokenName28() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-info</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch54() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#0c4a6f] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue54() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">info/light/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode28() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch54 />
        <TokenValue54 />
      </div>
    </div>
  );
}

function TokenSwatch55() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#1b3b4e] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue55() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">info/dark/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode28() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch55 />
        <TokenValue55 />
      </div>
    </div>
  );
}

function Tokencard28() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName28 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode28 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode28 />
      </div>
    </div>
  );
}

function TokenName29() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-info-accent</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch56() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#0c4a6f] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue56() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">info/light/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode29() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch56 />
        <TokenValue56 />
      </div>
    </div>
  );
}

function TokenSwatch57() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#5a9dc6] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue57() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">info/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode29() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch57 />
        <TokenValue57 />
      </div>
    </div>
  );
}

function Tokencard29() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName29 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode29 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode29 />
      </div>
    </div>
  );
}

function TokenName30() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-inverse</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch58() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#2d2d2d] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue58() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-strong</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode30() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch58 />
        <TokenValue58 />
      </div>
    </div>
  );
}

function TokenSwatch59() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e2e2e2] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue59() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode30() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch59 />
        <TokenValue59 />
      </div>
    </div>
  );
}

function Tokencard30() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName30 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode30 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode30 />
      </div>
    </div>
  );
}

function TokenName31() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-muted</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch60() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#848484] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue60() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode31() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch60 />
        <TokenValue60 />
      </div>
    </div>
  );
}

function TokenSwatch61() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#b0b0b0] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue61() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode31() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch61 />
        <TokenValue61 />
      </div>
    </div>
  );
}

function Tokencard31() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName31 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode31 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode31 />
      </div>
    </div>
  );
}

function TokenName32() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch62() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#525252] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue62() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode32() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch62 />
        <TokenValue62 />
      </div>
    </div>
  );
}

function TokenSwatch63() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e2e2e2] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue63() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode32() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch63 />
        <TokenValue63 />
      </div>
    </div>
  );
}

function Tokencard32() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName32 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode32 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode32 />
      </div>
    </div>
  );
}

function TokenName33() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-fixed-white</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch64() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#f8f9fa] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue64() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode33() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch64 />
        <TokenValue64 />
      </div>
    </div>
  );
}

function TokenSwatch65() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e2e2e2] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue65() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode33() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch65 />
        <TokenValue65 />
      </div>
    </div>
  );
}

function Tokencard33() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName33 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode33 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode33 />
      </div>
    </div>
  );
}

function TokenName34() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-fixed-black</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch66() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#2d2d2d] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue66() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-strong</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode34() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch66 />
        <TokenValue66 />
      </div>
    </div>
  );
}

function TokenSwatch67() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#292929] border border-[#434343] border-solid inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue67() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-strong</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode34() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch67 />
        <TokenValue67 />
      </div>
    </div>
  );
}

function Tokencard34() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName34 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode34 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode34 />
      </div>
    </div>
  );
}

function TokenName35() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">text-on-surface</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch68() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#f8f9fa] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue68() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-strong</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode35() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch68 />
        <TokenValue68 />
      </div>
    </div>
  );
}

function TokenSwatch69() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#292929] border border-[#434343] border-solid inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue69() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-strong</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode35() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch69 />
        <TokenValue69 />
      </div>
    </div>
  );
}

function Tokencard35() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName35 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode35 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode35 />
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Tokencard20 />
      <Tokencard21 />
      <Tokencard22 />
      <Tokencard23 />
      <Tokencard24 />
      <Tokencard25 />
      <Tokencard26 />
      <Tokencard27 />
      <Tokencard28 />
      <Tokencard29 />
      <Tokencard30 />
      <Tokencard31 />
      <Tokencard32 />
      <Tokencard33 />
      <Tokencard34 />
      <Tokencard35 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame5 />
      <Frame7 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[880px]">
      <Frame4 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame1 />
      <Frame />
      <Frame3 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-[#f8f9fa] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[16px] relative w-full">
          <div className="flex flex-col font-['Varela:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">
            <p className="leading-[24px]">Surface/Border</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TokenName36() {
  return (
    <div className="flex-[1_0_0] h-full max-w-[320px] min-h-px min-w-px relative" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
            <p className="leading-[24px] whitespace-pre-wrap">border-primary-subtle</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch70() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#cce0fe] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue70() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">primary/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode36() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch70 />
        <TokenValue70 />
      </div>
    </div>
  );
}

function TokenSwatch71() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#162c4d] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue71() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">primary/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode36() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch71 />
        <TokenValue71 />
      </div>
    </div>
  );
}

function Tokencard36() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TokenName36 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode36 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode36 />
      </div>
    </div>
  );
}

function TokenName37() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-primary-main</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch72() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#0766f1] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue72() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">primary/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode37() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch72 />
        <TokenValue72 />
      </div>
    </div>
  );
}

function TokenSwatch73() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#336ab9] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue73() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">primary/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode37() {
  return (
    <div className="bg-[#292929] flex-[1_0_0] h-full max-w-[280px] min-h-px min-w-px relative" data-name="tokenPreview (dark mode)">
      <div aria-hidden="true" className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-[transparent] border-b border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
          <TokenSwatch73 />
          <TokenValue73 />
        </div>
      </div>
    </div>
  );
}

function Tokencard37() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName37 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode37 />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TokenPreviewDarkMode37 />
      </div>
    </div>
  );
}

function TokenName38() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-secondary-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch74() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#f8dff8] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue74() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">secondary/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode38() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch74 />
        <TokenValue74 />
      </div>
    </div>
  );
}

function TokenSwatch75() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#823a82] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue75() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">secondary/dark/bold</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode38() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch75 />
        <TokenValue75 />
      </div>
    </div>
  );
}

function Tokencard38() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName38 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode38 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode38 />
      </div>
    </div>
  );
}

function TokenName39() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-secondary-main</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch76() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#dc5ddc] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue76() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">secondary/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode39() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch76 />
        <TokenValue76 />
      </div>
    </div>
  );
}

function TokenSwatch77() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#c376c3] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue77() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">secondary/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode39() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch77 />
        <TokenValue77 />
      </div>
    </div>
  );
}

function Tokencard39() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName39 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode39 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode39 />
      </div>
    </div>
  );
}

function TokenName40() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-success-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch78() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e6f4ef] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue78() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">success/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode40() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch78 />
        <TokenValue78 />
      </div>
    </div>
  );
}

function TokenSwatch79() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#1d7558] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue79() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">success/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode40() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch79 />
        <TokenValue79 />
      </div>
    </div>
  );
}

function Tokencard40() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName40 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode40 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode40 />
      </div>
    </div>
  );
}

function TokenName41() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-success</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch80() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#009262] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue80() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">success/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode41() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch80 />
        <TokenValue80 />
      </div>
    </div>
  );
}

function TokenSwatch81() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#1d7558] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue81() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">sucess/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode41() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch81 />
        <TokenValue81 />
      </div>
    </div>
  );
}

function Tokencard41() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName41 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode41 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode41 />
      </div>
    </div>
  );
}

function TokenName42() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-warning-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch82() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#fef8ec] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue82() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">warning/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode42() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch82 />
        <TokenValue82 />
      </div>
    </div>
  );
}

function TokenSwatch83() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#d2b065] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue83() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">warning/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode42() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch83 />
        <TokenValue83 />
      </div>
    </div>
  );
}

function Tokencard42() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName42 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode42 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode42 />
      </div>
    </div>
  );
}

function TokenName43() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-warning</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch84() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#f6bd41] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue84() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">warning/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode43() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch84 />
        <TokenValue84 />
      </div>
    </div>
  );
}

function TokenSwatch85() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#d2b065] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue85() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">warning/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode43() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch85 />
        <TokenValue85 />
      </div>
    </div>
  );
}

function Tokencard43() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName43 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode43 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode43 />
      </div>
    </div>
  );
}

function TokenName44() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-error-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch86() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#f7e9e9] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue86() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">error/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode44() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch86 />
        <TokenValue86 />
      </div>
    </div>
  );
}

function TokenSwatch87() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#95403c] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue87() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px]" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe] whitespace-nowrap">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] h-[15px] justify-center not-italic relative shrink-0 text-[#e2e2e2] w-[112px]">
        <p className="leading-[16px] whitespace-pre-wrap">error/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode44() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch87 />
        <TokenValue87 />
      </div>
    </div>
  );
}

function Tokencard44() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName44 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode44 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode44 />
      </div>
    </div>
  );
}

function TokenName45() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-error</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch88() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#b3251e] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue88() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">error/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode45() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch88 />
        <TokenValue88 />
      </div>
    </div>
  );
}

function TokenSwatch89() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#95403c] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue89() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">error/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode45() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch89 />
        <TokenValue89 />
      </div>
    </div>
  );
}

function Tokencard45() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName45 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode45 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode45 />
      </div>
    </div>
  );
}

function TokenName46() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-info-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch90() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e7f0f5] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue90() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">info/light/subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode46() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch90 />
        <TokenValue90 />
      </div>
    </div>
  );
}

function TokenSwatch91() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#2d6383] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue91() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">info/dark/main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode46() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch91 />
        <TokenValue91 />
      </div>
    </div>
  );
}

function Tokencard46() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName46 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode46 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode46 />
      </div>
    </div>
  );
}

function TokenName47() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-info</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch92() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#116a9f] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue92() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">info/light/main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode47() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch92 />
        <TokenValue92 />
      </div>
    </div>
  );
}

function TokenSwatch93() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#5a9dc6] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue93() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">info/dark/soft</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode47() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch93 />
        <TokenValue93 />
      </div>
    </div>
  );
}

function Tokencard47() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName47 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode47 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode47 />
      </div>
    </div>
  );
}

function TokenName48() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-gray-subtle-alpha50</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch94() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #F8F9FA)" fillOpacity="0.5" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue94() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-subtle-alpha50</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode48() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch94 />
        <TokenValue94 />
      </div>
    </div>
  );
}

function TokenSwatch95() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[rgba(226,226,226,0.5)] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue95() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-subtle-alpha50</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode48() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch95 />
        <TokenValue95 />
      </div>
    </div>
  );
}

function Tokencard48() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName48 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode48 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode48 />
      </div>
    </div>
  );
}

function TokenName49() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-gray-subtle</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch96() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #F8F9FA)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue96() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode49() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch96 />
        <TokenValue96 />
      </div>
    </div>
  );
}

function TokenSwatch97() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#292929] border border-[#6c6c6c] border-solid inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue97() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-strong</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode49() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch97 />
        <TokenValue97 />
      </div>
    </div>
  );
}

function Tokencard49() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName49 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode49 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode49 />
      </div>
    </div>
  );
}

function TokenName50() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-gray-soft-alpha50</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch98() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #B3B3B3)" fillOpacity="0.5" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue98() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-soft-alpha50</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode50() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch98 />
        <TokenValue98 />
      </div>
    </div>
  );
}

function TokenSwatch99() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#808080] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue99() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode50() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch99 />
        <TokenValue99 />
      </div>
    </div>
  );
}

function Tokencard50() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName50 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode50 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode50 />
      </div>
    </div>
  );
}

function TokenName51() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-gray-soft</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch100() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #F8F9FA)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue100() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode51() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch100 />
        <TokenValue100 />
      </div>
    </div>
  );
}

function TokenSwatch101() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#404040] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue101() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-bold</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode51() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch101 />
        <TokenValue101 />
      </div>
    </div>
  );
}

function Tokencard51() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName51 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode51 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode51 />
      </div>
    </div>
  );
}

function TokenName52() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-gray-main</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch102() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #848484)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue102() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-main</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode52() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch102 />
        <TokenValue102 />
      </div>
    </div>
  );
}

function TokenSwatch103() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#808080] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue103() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-main</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode52() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch103 />
        <TokenValue103 />
      </div>
    </div>
  );
}

function Tokencard52() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName52 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode52 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode52 />
      </div>
    </div>
  );
}

function TokenName53() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-gray-bold</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch104() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #525252)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue104() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-bold</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode53() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch104 />
        <TokenValue104 />
      </div>
    </div>
  );
}

function TokenSwatch105() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[rgba(176,176,176,0.5)] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue105() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-soft-alpha50</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode53() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch105 />
        <TokenValue105 />
      </div>
    </div>
  );
}

function Tokencard53() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName53 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode53 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode53 />
      </div>
    </div>
  );
}

function TokenName54() {
  return (
    <div className="h-full max-w-[320px] relative shrink-0 w-[320px]" data-name="tokenName">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center max-w-[inherit] p-[16px] relative size-full">
        <div className="flex flex-[1_0_0] flex-col font-['Varela:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#172b4d] text-[16px]">
          <p className="leading-[24px] whitespace-pre-wrap">border-gray-strong</p>
        </div>
      </div>
    </div>
  );
}

function TokenSwatch106() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <path d={svgPaths.p3af51c80} fill="var(--fill-0, #2D2D2D)" id="swatch" />
      </svg>
    </div>
  );
}

function TokenValue106() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#626f86]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#2d2d2d]">
        <p className="leading-[16px]">neutral/light/gray-strong</p>
      </div>
    </div>
  );
}

function TokenPreviewLightMode54() {
  return (
    <div className="bg-white h-full max-w-[280px] relative shrink-0 w-[280px]" data-name="tokenPreview (light mode)">
      <div aria-hidden="true" className="absolute border-[rgba(179,179,179,0.5)] border-b border-l border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-[transparent] border-b border-l border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch106 />
        <TokenValue106 />
      </div>
    </div>
  );
}

function TokenSwatch107() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name=".{tokenSwatch}">
      <div className="absolute bg-size-[8px_8px] bg-top-left inset-0 rounded-[3px]" data-name="pattern" style={{ backgroundImage: `url('${imgPattern}')` }} />
      <div className="absolute bg-[#e2e2e2] inset-0 rounded-[3px]" data-name="swatch" />
    </div>
  );
}

function TokenValue107() {
  return (
    <div className="bg-[rgba(9,30,66,0.06)] content-stretch flex gap-[4px] items-start leading-[0] px-[4px] py-[2px] relative rounded-[3px] shrink-0 text-[12px] whitespace-nowrap" data-name="tokenValue">
      <div className="flex flex-col font-['SF_Compact:Regular',sans-serif] font-[457.8999938964844] justify-center relative shrink-0 text-[#cce0fe]">
        <p className="leading-[16px]">􀉣</p>
      </div>
      <div className="flex flex-col font-['Varela:Regular',sans-serif] justify-center not-italic relative shrink-0 text-[#e2e2e2]">
        <p className="leading-[16px]">neutral/dark/gray-subtle</p>
      </div>
    </div>
  );
}

function TokenPreviewDarkMode54() {
  return (
    <div className="bg-[#292929] h-full max-w-[280px] relative shrink-0 w-[279px]" data-name="tokenPreview (dark mode)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center max-w-[inherit] p-[16px] relative size-full">
        <TokenSwatch107 />
        <TokenValue107 />
      </div>
    </div>
  );
}

function Tokencard54() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-name="tokencard">
      <div className="flex flex-row items-center self-stretch">
        <TokenName54 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewLightMode54 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <TokenPreviewDarkMode54 />
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Tokencard36 />
      <Tokencard37 />
      <Tokencard38 />
      <Tokencard39 />
      <Tokencard40 />
      <Tokencard41 />
      <Tokencard42 />
      <Tokencard43 />
      <Tokencard44 />
      <Tokencard45 />
      <Tokencard46 />
      <Tokencard47 />
      <Tokencard48 />
      <Tokencard49 />
      <Tokencard50 />
      <Tokencard51 />
      <Tokencard52 />
      <Tokencard53 />
      <Tokencard54 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame9 />
      <Frame10 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[382px] top-[257px] w-[881px]">
      <Tokencard />
      <Frame2 />
      <Frame8 />
    </div>
  );
}

export default function Tokens() {
  return (
    <div className="bg-white relative size-full" data-name="Tokens">
      <p className="-translate-x-1/2 absolute font-['Varela_Round:Bold',sans-serif] leading-[76.8px] left-1/2 not-italic text-[#2d2d2d] text-[64px] text-center top-[80px]">Tokens -Surface/Background</p>
      <Frame6 />
    </div>
  );
}