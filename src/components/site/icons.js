// Phosphor icons, regular weight only, under the names the pages use; size is set once here.
import React from 'react';
import {
  PiArrowRight, PiArrowSquareOut, PiArrowsClockwise, PiArrowsLeftRight, PiArrowUpRight, PiBookOpen, PiBrain, PiBug, PiBuildings,
  PiCaretDown, PiChatCircleText, PiCheck, PiCheckBold, PiCheckCircle, PiClipboardText, PiClockCounterClockwise, PiCloud, PiCode,
  PiCopy, PiDatabase, PiEnvelope, PiEyeSlash, PiFileText, PiFiles, PiFolderOpen, PiGauge, PiGitBranch, PiGithubLogo, PiGlobe,
  PiHardDrives, PiHeadset, PiKey, PiLightning, PiList, PiLock, PiMinus, PiMagnifyingGlass, PiMonitor, PiMoon, PiPlugsConnected, PiPlus,
  PiPuzzlePiece, PiPulse, PiQuotes, PiRobot, PiSealCheck, PiShareNetwork, PiShieldCheck, PiShieldWarning, PiSignIn,
  PiSlidersHorizontal, PiStack, PiStorefront, PiSun, PiTerminalWindow, PiTray, PiTreeStructure, PiUploadSimple, PiUser, PiUsers,
  PiUserCircle, PiWarningCircle, PiX, PiXCircle,
} from 'react-icons/pi';

const icon = (Phosphor) => {
  const Icon = ({ size = 20, ...rest }) => <Phosphor aria-hidden="true" focusable="false" size={size} {...rest} />;
  return Icon;
};

// Places and concepts
export const Spaces = icon(PiTray);
export const Documents = icon(PiFiles);
export const Agents = icon(PiRobot);
export const Orgs = icon(PiBuildings);
export const Guardrails = icon(PiShieldCheck);
export const Audit = icon(PiClipboardText);
export const Memory = icon(PiBrain);
export const Connectors = icon(PiPlugsConnected);
export const Marketplace = icon(PiStorefront);
export const Modules = icon(PiPuzzlePiece);
export const Searching = icon(PiMagnifyingGlass);
export const Users = icon(PiUsers);
export const Traces = icon(PiPulse);
export const Versions = icon(PiClockCounterClockwise);
export const Branch = icon(PiGitBranch);
export const Docs = icon(PiBookOpen);
export const Support = icon(PiHeadset);
export const Verified = icon(PiSealCheck);
export const CircleCheck = icon(PiCheckCircle);
export const CircleX = icon(PiXCircle);
export const Skills = icon(PiLightning);
export const Ask = icon(PiChatCircleText);
export const Share = icon(PiShareNetwork);
export const Controls = icon(PiSlidersHorizontal);
export const SkillScan = icon(PiShieldWarning);
export const Folder = icon(PiFolderOpen);
export const Person = icon(PiUserCircle);
export const Developer = icon(PiCode);
export const Monitor = icon(PiMonitor);
export const SignIn = icon(PiSignIn);
export const Stack = icon(PiStack);

// Objects
export const Token = icon(PiKey);
export const Lock = icon(PiLock);
export const Database = icon(PiDatabase);
export const Globe = icon(PiGlobe);
export const Network = icon(PiTreeStructure);
export const Cloud = icon(PiCloud);
export const Server = icon(PiHardDrives);
export const Code = icon(PiCode);
export const Terminal = icon(PiTerminalWindow);
export const Chat = icon(PiChatCircleText);
export const User = icon(PiUser);
export const FileText = icon(PiFileText);
export const Plans = icon(PiGauge);
export const GitHub = icon(PiGithubLogo);
export const Bug = icon(PiBug);
export const Envelope = icon(PiEnvelope);
export const Quote = icon(PiQuotes);
export const Hidden = icon(PiEyeSlash);
export const ShieldWarning = icon(PiShieldWarning);
export const Sun = icon(PiSun);
export const Moon = icon(PiMoon);

// Actions
export const ArrowRight = icon(PiArrowRight);
export const ArrowUpRight = icon(PiArrowUpRight);
export const Upload = icon(PiUploadSimple);
export const ExternalLink = icon(PiArrowSquareOut);
export const ChevronDown = icon(PiCaretDown);
export const Check = icon(PiCheck);
export const CheckBold = icon(PiCheckBold);
export const Copy = icon(PiCopy);
export const Menu = icon(PiList);
export const X = icon(PiX);
export const Plus = icon(PiPlus);
export const Minus = icon(PiMinus);
export const Search = icon(PiMagnifyingGlass);
export const Refresh = icon(PiArrowsClockwise);
export const Switch = icon(PiArrowsLeftRight);
export const AlertCircle = icon(PiWarningCircle);
