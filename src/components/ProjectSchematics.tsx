import React from 'react';
import type { PortfolioProject } from '../data/portfolioData';

export function HeroSystemsBlueprint() {
  return (
    <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#0D0D11] lg:p-8">
      {/* Subtle architectural dot backdrop */}
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" />

      {/* Warm amber focal glow - restrained and atmospheric */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/12 blur-3xl dark:bg-amber-500/15"
      />

      {/* Top editorial header inside visual frame */}
      <div className="relative z-10 flex items-center justify-between border-b border-zinc-200/80 pb-4 dark:border-zinc-800/80">
        <span className="font-mono text-xs tracking-wide text-zinc-500 dark:text-zinc-400">
          Engineering Architecture
        </span>
        <span className="font-mono text-xs text-amber-700 tabular-nums dark:text-amber-400">
          Go · Python · Solidity
        </span>
      </div>

      {/* Precision SVG Layered Systems Schematic */}
      <div className="relative z-10 my-6 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 420 236"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full max-w-[400px]"
          role="img"
          aria-label="Layered backend and security architecture schematic"
        >
          {/* Vertical data spine */}
          <line
            x1="210"
            y1="26"
            x2="210"
            y2="210"
            className="stroke-zinc-300 dark:stroke-zinc-700"
            strokeWidth="1.25"
            strokeDasharray="3 4"
          />

          {/* Layer 1: Edge / HTTP & Security Boundary */}
          <g>
            <rect
              x="36"
              y="12"
              width="348"
              height="44"
              rx="10"
              className="fill-zinc-50 stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700/90"
              strokeWidth="1"
            />
            <rect
              x="48"
              y="26"
              width="8"
              height="16"
              rx="2"
              className="fill-amber-600 dark:fill-amber-500"
            />
            <text
              x="68"
              y="31"
              className="fill-zinc-900 font-sans text-[12px] font-semibold dark:fill-zinc-100"
            >
              HTTP Boundary &amp; Validation
            </text>
            <text
              x="68"
              y="46"
              className="fill-zinc-500 font-mono text-[10px] dark:fill-zinc-400"
            >
              Middleware · Request Limits · Panic Recovery
            </text>
            <text
              x="368"
              y="38"
              textAnchor="end"
              className="fill-amber-700 font-mono text-[10px] dark:fill-amber-400"
            >
              01
            </text>
          </g>

          {/* Layer 2: Domain Service & OOP Logic */}
          <g>
            <rect
              x="36"
              y="74"
              width="348"
              height="44"
              rx="10"
              className="fill-zinc-50 stroke-amber-500/60 dark:fill-[#16151B] dark:stroke-amber-500/50"
              strokeWidth="1.25"
            />
            <rect
              x="48"
              y="88"
              width="8"
              height="16"
              rx="2"
              className="fill-amber-600 dark:fill-amber-400"
            />
            <text
              x="68"
              y="93"
              className="fill-zinc-900 font-sans text-[12px] font-semibold dark:fill-zinc-100"
            >
              Domain Services &amp; Interface Contracts
            </text>
            <text
              x="68"
              y="108"
              className="fill-zinc-500 font-mono text-[10px] dark:fill-zinc-400"
            >
              Go Services · Python OOP · Atomic Decimal Ledger
            </text>
            <text
              x="368"
              y="100"
              textAnchor="end"
              className="fill-amber-700 font-mono text-[10px] dark:fill-amber-400"
            >
              02
            </text>
          </g>

          {/* Layer 3: Persistence & Verification */}
          <g>
            <rect
              x="36"
              y="136"
              width="166"
              height="46"
              rx="10"
              className="fill-zinc-50 stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700/90"
              strokeWidth="1"
            />
            <text
              x="50"
              y="156"
              className="fill-zinc-900 font-sans text-[11.5px] font-semibold dark:fill-zinc-100"
            >
              PostgreSQL &amp; SQL
            </text>
            <text
              x="50"
              y="171"
              className="fill-zinc-500 font-mono text-[9.5px] dark:fill-zinc-400"
            >
              Parameterized · Migrated
            </text>

            <rect
              x="218"
              y="136"
              width="166"
              height="46"
              rx="10"
              className="fill-zinc-50 stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700/90"
              strokeWidth="1"
            />
            <text
              x="232"
              y="156"
              className="fill-zinc-900 font-sans text-[11.5px] font-semibold dark:fill-zinc-100"
            >
              Security &amp; Audits
            </text>
            <text
              x="232"
              y="171"
              className="fill-zinc-500 font-mono text-[9.5px] dark:fill-zinc-400"
            >
              Slither · 30+ Exploits
            </text>
          </g>

          {/* Foundation Bar: Testing & QA Discipline */}
          <g>
            <rect
              x="36"
              y="198"
              width="348"
              height="28"
              rx="8"
              className="fill-amber-500/12 stroke-amber-600/35 dark:fill-amber-500/10 dark:stroke-amber-500/30"
              strokeWidth="1"
            />
            <text
              x="210"
              y="216"
              textAnchor="middle"
              className="fill-amber-900 font-mono text-[10.5px] font-medium dark:fill-amber-300"
            >
              Testing-First Foundation · CI Race Checks · 5+ Yr QA Lead
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom factual anchor row */}
      <div className="relative z-10 grid grid-cols-2 gap-4 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
        <div>
          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            Primary Stack
          </p>
          <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Go · Python · PostgreSQL
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            Based In
          </p>
          <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Mumbai, India
          </p>
        </div>
      </div>
    </div>
  );
}

export function ProjectSchematicVisual({
  projectId,
}: {
  projectId: PortfolioProject['id'];
}) {
  if (projectId === 'job-tracker-api') {
    return (
      <div className="bg-architectural-grid relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-50 px-5 dark:border-zinc-800/80 dark:bg-[#0B0B0F]">
        <svg
          viewBox="0 0 360 116"
          fill="none"
          className="h-auto w-full max-w-[340px]"
          aria-hidden="true"
        >
          {/* Pipeline connections */}
          <path
            d="M84 58H106M180 58H202M276 58H294"
            className="stroke-amber-600/70 dark:stroke-amber-500/70"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect
            x="10"
            y="32"
            width="74"
            height="52"
            rx="8"
            className="fill-white stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700"
          />
          <text
            x="47"
            y="55"
            textAnchor="middle"
            className="fill-zinc-900 font-mono text-[10px] font-medium dark:fill-zinc-100"
          >
            Handler
          </text>
          <text
            x="47"
            y="70"
            textAnchor="middle"
            className="fill-zinc-500 font-mono text-[8.5px] dark:fill-zinc-400"
          >
            net/http
          </text>

          <rect
            x="106"
            y="32"
            width="74"
            height="52"
            rx="8"
            className="fill-white stroke-amber-500/70 dark:fill-[#16151C] dark:stroke-amber-500/60"
          />
          <text
            x="143"
            y="55"
            textAnchor="middle"
            className="fill-zinc-900 font-mono text-[10px] font-medium dark:fill-zinc-100"
          >
            Service
          </text>
          <text
            x="143"
            y="70"
            textAnchor="middle"
            className="fill-amber-700 font-mono text-[8.5px] dark:fill-amber-400"
          >
            Interface
          </text>

          <rect
            x="202"
            y="32"
            width="74"
            height="52"
            rx="8"
            className="fill-white stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700"
          />
          <text
            x="239"
            y="55"
            textAnchor="middle"
            className="fill-zinc-900 font-mono text-[10px] font-medium dark:fill-zinc-100"
          >
            Repo
          </text>
          <text
            x="239"
            y="70"
            textAnchor="middle"
            className="fill-zinc-500 font-mono text-[8.5px] dark:fill-zinc-400"
          >
            SQL Param
          </text>

          <rect
            x="294"
            y="32"
            width="56"
            height="52"
            rx="8"
            className="fill-amber-500/12 stroke-amber-600/40 dark:fill-amber-500/10 dark:stroke-amber-500/40"
          />
          <text
            x="322"
            y="55"
            textAnchor="middle"
            className="fill-amber-900 font-mono text-[10px] font-semibold dark:fill-amber-300"
          >
            PG
          </text>
          <text
            x="322"
            y="70"
            textAnchor="middle"
            className="fill-amber-800/80 font-mono text-[8.5px] dark:fill-amber-400/80"
          >
            ~90% Cov
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'bank-account-system') {
    return (
      <div className="bg-architectural-grid relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-50 px-5 dark:border-zinc-800/80 dark:bg-[#0B0B0F]">
        <svg
          viewBox="0 0 320 118"
          fill="none"
          className="h-auto w-full max-w-[300px]"
          aria-hidden="true"
        >
          {/* Inheritance hierarchy */}
          <path
            d="M160 44V58M160 58H86V70M160 58H234V70"
            className="stroke-amber-600/70 dark:stroke-amber-500/70"
            strokeWidth="1.4"
          />
          <rect
            x="92"
            y="10"
            width="136"
            height="34"
            rx="8"
            className="fill-white stroke-amber-500/70 dark:fill-[#16151C] dark:stroke-amber-500/60"
          />
          <text
            x="160"
            y="31"
            textAnchor="middle"
            className="fill-zinc-900 font-mono text-[10.5px] font-medium dark:fill-zinc-100"
          >
            Abstract Account
          </text>

          <rect
            x="22"
            y="70"
            width="128"
            height="38"
            rx="8"
            className="fill-white stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700"
          />
          <text
            x="86"
            y="88"
            textAnchor="middle"
            className="fill-zinc-900 font-mono text-[10px] font-medium dark:fill-zinc-100"
          >
            SavingsAccount
          </text>
          <text
            x="86"
            y="101"
            textAnchor="middle"
            className="fill-zinc-500 font-mono text-[8.5px] dark:fill-zinc-400"
          >
            Decimal · Banker’s Round
          </text>

          <rect
            x="170"
            y="70"
            width="128"
            height="38"
            rx="8"
            className="fill-white stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700"
          />
          <text
            x="234"
            y="88"
            textAnchor="middle"
            className="fill-zinc-900 font-mono text-[10px] font-medium dark:fill-zinc-100"
          >
            CheckingAccount
          </text>
          <text
            x="234"
            y="101"
            textAnchor="middle"
            className="fill-zinc-500 font-mono text-[8.5px] dark:fill-zinc-400"
          >
            Overdraft · Atomic Tx
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'ethernaut-security-research') {
    return (
      <div className="bg-architectural-grid relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-50 px-5 dark:border-zinc-800/80 dark:bg-[#0B0B0F]">
        <svg
          viewBox="0 0 320 116"
          fill="none"
          className="h-auto w-full max-w-[300px]"
          aria-hidden="true"
        >
          {/* Threat vector concentric frame */}
          <rect
            x="18"
            y="16"
            width="284"
            height="84"
            rx="10"
            className="fill-white stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700"
          />
          <line
            x1="18"
            y1="44"
            x2="302"
            y2="44"
            className="stroke-zinc-200 dark:stroke-zinc-800"
          />
          <text
            x="32"
            y="34"
            className="fill-amber-700 font-mono text-[10px] font-medium dark:fill-amber-400"
          >
            EVM Audit Matrix · 30+ Exploits
          </text>
          <text
            x="32"
            y="66"
            className="fill-zinc-800 font-mono text-[10px] dark:fill-zinc-200"
          >
            Reentrancy · Access Control · DoS
          </text>
          <text
            x="32"
            y="84"
            className="fill-zinc-500 font-mono text-[9.5px] dark:fill-zinc-400"
          >
            Aave Labs v4 Open Bounty (Sherlock)
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="bg-architectural-grid relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-50 px-5 dark:border-zinc-800/80 dark:bg-[#0B0B0F]">
      <svg
        viewBox="0 0 360 116"
        fill="none"
        className="h-auto w-full max-w-[340px]"
        aria-hidden="true"
      >
        <rect
          x="12"
          y="20"
          width="104"
          height="76"
          rx="8"
          className="fill-white stroke-amber-500/70 dark:fill-[#16151C] dark:stroke-amber-500/60"
        />
        <text
          x="64"
          y="50"
          textAnchor="middle"
          className="fill-zinc-900 font-mono text-[10px] font-semibold dark:fill-zinc-100"
        >
          w3-kit
        </text>
        <text
          x="64"
          y="67"
          textAnchor="middle"
          className="fill-amber-700 font-mono text-[9px] dark:fill-amber-400"
        >
          60+ Unit Tests
        </text>
        <text
          x="64"
          y="81"
          textAnchor="middle"
          className="fill-zinc-500 font-mono text-[8.5px] dark:fill-zinc-400"
        >
          Slither Verified
        </text>

        <rect
          x="128"
          y="20"
          width="104"
          height="76"
          rx="8"
          className="fill-white stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700"
        />
        <text
          x="180"
          y="50"
          textAnchor="middle"
          className="fill-zinc-900 font-mono text-[10px] font-semibold dark:fill-zinc-100"
        >
          MultiSig
        </text>
        <text
          x="180"
          y="67"
          textAnchor="middle"
          className="fill-zinc-500 font-mono text-[9px] dark:fill-zinc-400"
        >
          Nexus Auctions
        </text>
        <text
          x="180"
          y="81"
          textAnchor="middle"
          className="fill-zinc-500 font-mono text-[8.5px] dark:fill-zinc-400"
        >
          EVM Protocols
        </text>

        <rect
          x="244"
          y="20"
          width="104"
          height="76"
          rx="8"
          className="fill-white stroke-zinc-300 dark:fill-[#14141A] dark:stroke-zinc-700"
        />
        <text
          x="296"
          y="50"
          textAnchor="middle"
          className="fill-zinc-900 font-mono text-[10px] font-semibold dark:fill-zinc-100"
        >
          Artemis
        </text>
        <text
          x="296"
          y="67"
          textAnchor="middle"
          className="fill-amber-700 font-mono text-[9px] dark:fill-amber-400"
        >
          140+ Tests
        </text>
        <text
          x="296"
          y="81"
          textAnchor="middle"
          className="fill-zinc-500 font-mono text-[8.5px] dark:fill-zinc-400"
        >
          Staking Vault
        </text>
      </svg>
    </div>
  );
}
