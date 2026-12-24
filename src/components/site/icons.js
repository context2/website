// Phosphor icons under the names the pages use, as in the console: duotone for places and concepts, fill for objects and plain for actions; size is set once here.
import React from 'react';
import {
  PiArrowRight, PiArrowSquareOut, PiArrowsClockwise, PiBookOpenDuotone, PiBrainDuotone, PiBuildingsDuotone, PiCaretDown, PiCheck,
  PiCheckBold, PiCheckCircleDuotone, PiChatCircleTextFill, PiClipboardTextDuotone, PiCloudFill, PiCodeFill, PiCopy, PiDatabaseFill,
  PiFileTextFill, PiFilesDuotone, PiGaugeFill, PiGithubLogoFill, PiGitBranchDuotone, PiGlobeFill, PiHardDrivesFill, PiHeadsetDuotone,
  PiKeyFill, PiList, PiLockFill, PiMagnifyingGlass, PiMagnifyingGlassDuotone, PiMoonFill, PiPlugsConnectedDuotone, PiPlus,
  PiPuzzlePieceDuotone, PiRobotDuotone, PiSealCheckDuotone, PiShieldCheckDuotone, PiShieldWarningFill, PiStackDuotone,
  PiStorefrontDuotone, PiSunFill, PiTreeStructureFill, PiUserFill, PiUsersDuotone, PiWarningCircle, PiX, PiXCircleDuotone,
  PiArrowsLeftRight, PiToolboxDuotone, PiTerminalWindowFill, PiBugFill, PiEnvelopeFill, PiPulseDuotone, PiQuotesFill, PiEyeSlashFill,
} from 'react-icons/pi';

const icon = (Phosphor) => {
  const Icon = ({ size = 18, ...rest }) => <Phosphor aria-hidden="true" focusable="false" size={size} {...rest} />;
  return Icon;
};

// Places and concepts: duotone, the console's empty-state pictures
export const Spaces = icon(PiStackDuotone);
export const Documents = icon(PiFilesDuotone);
export const Agents = icon(PiRobotDuotone);
export const Orgs = icon(PiBuildingsDuotone);
export const Guardrails = icon(PiShieldCheckDuotone);
export const Audit = icon(PiClipboardTextDuotone);
export const Memory = icon(PiBrainDuotone);
export const Connectors = icon(PiPlugsConnectedDuotone);
export const Marketplace = icon(PiStorefrontDuotone);
export const Modules = icon(PiPuzzlePieceDuotone);
export const Searching = icon(PiMagnifyingGlassDuotone);
export const Users = icon(PiUsersDuotone);
export const Traces = icon(PiPulseDuotone);
export const Versions = icon(PiGitBranchDuotone);
export const Docs = icon(PiBookOpenDuotone);
export const Support = icon(PiHeadsetDuotone);
export const Verified = icon(PiSealCheckDuotone);
export const CircleCheck = icon(PiCheckCircleDuotone);
export const CircleX = icon(PiXCircleDuotone);
export const Skills = icon(PiToolboxDuotone);

// Objects: fill
export const Token = icon(PiKeyFill);
export const Lock = icon(PiLockFill);
export const Database = icon(PiDatabaseFill);
export const Globe = icon(PiGlobeFill);
export const Network = icon(PiTreeStructureFill);
export const Cloud = icon(PiCloudFill);
export const Server = icon(PiHardDrivesFill);
export const Code = icon(PiCodeFill);
export const Terminal = icon(PiTerminalWindowFill);
export const Chat = icon(PiChatCircleTextFill);
export const User = icon(PiUserFill);
export const FileText = icon(PiFileTextFill);
export const Plans = icon(PiGaugeFill);
export const GitHub = icon(PiGithubLogoFill);
export const Bug = icon(PiBugFill);
export const Envelope = icon(PiEnvelopeFill);
export const Quote = icon(PiQuotesFill);
export const Hidden = icon(PiEyeSlashFill);
export const ShieldWarning = icon(PiShieldWarningFill);
export const Sun = icon(PiSunFill);
export const Moon = icon(PiMoonFill);

// Actions: plain
export const ArrowRight = icon(PiArrowRight);
export const ExternalLink = icon(PiArrowSquareOut);
export const ChevronDown = icon(PiCaretDown);
export const Check = icon(PiCheck);
export const CheckBold = icon(PiCheckBold);
export const Copy = icon(PiCopy);
export const Menu = icon(PiList);
export const X = icon(PiX);
export const Plus = icon(PiPlus);
export const Search = icon(PiMagnifyingGlass);
export const Refresh = icon(PiArrowsClockwise);
export const Switch = icon(PiArrowsLeftRight);
export const AlertCircle = icon(PiWarningCircle);
