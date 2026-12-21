---
title: Open Source Contributions
lastmod: 2026-12-21
---

## Linux kernel & LLVM

Source: [Linux upstream](https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/log/?qt=grep&q=Yazhou+Tang), [Linux bpf-next tree](https://git.kernel.org/pub/scm/linux/kernel/git/bpf/bpf-next.git/log/?qt=grep&q=Yazhou+Tang)

### Add UHMUL and SHMUL instructions

2026-10-30 · bpf-next · [Patch series v3](https://kernelthread.org/t/20261023-bpf-hmul-v3-0-b99e808cb28b@outlook.com) · [LLVM PR #234076](https://github.com/llvm/llvm-project/pull/234076)

<details>
<summary>7 commits</summary>

* `f09c72811afa` [bpf: Add UHMUL and SHMUL instructions](https://github.com/kernel-patches/bpf/commit/f09c72811afa19f71993f74adf85c8c215d73f26)
* `eab118af696e` [bpf, x86: JIT UHMUL and SHMUL on x86-64](https://github.com/kernel-patches/bpf/commit/eab118af696e3ad291be3491b71ed83178bf0f8b)
* `a07460d1665c` [bpf, arm64: JIT UHMUL and SHMUL](https://github.com/kernel-patches/bpf/commit/a07460d1665c734e55b08ac2dc62921dd4a07c38)
* `503b293a4fa5` [bpf, riscv: JIT UHMUL and SHMUL on RV64](https://github.com/kernel-patches/bpf/commit/503b293a4fa5d570452370aa799a61f2dc87c559)
* `997add3abaa3` [bpf: Refactor ALU instruction variant validation](https://github.com/kernel-patches/bpf/commit/997add3abaa397276c474e71eaa417f79f9acbfd)
* `c9ec5e4256c1` [bpf: Add verifier support for UHMUL and SHMUL](https://github.com/kernel-patches/bpf/commit/c9ec5e4256c17409f159081fc9e97a15d1b7448a)
* `ddd86412ac01` [selftests/bpf: Add bytecode tests for UHMUL and SHMUL](https://github.com/kernel-patches/bpf/commit/ddd86412ac01e4e04c8443185238db745353f2a9)

</details>

### Simplify cnum operations

2026-08-20 · [Patch series v4](https://kernelthread.org/t/20260730102129.15209-1-vldsampaio@pm.me)

<details>
<summary>3 commits</summary>

* `4e3fb5bba680` [bpf: Simplify cnum contains() by removing redundant branches](https://github.com/torvalds/linux/commit/4e3fb5bba680c1778e05a120c3793d22204f8fd4)
* `b601a4ecbe67` [bpf: Simplify cnum normalize() by dropping unnecessary comparisons](https://github.com/torvalds/linux/commit/b601a4ecbe672371776785bd7ac142af0ac395ac)
* `705249119d94` [bpf: Avoid redundant min()/max() in cnum signed bounds](https://github.com/torvalds/linux/commit/705249119d942e7228d9207800ddfa13e4601b19)

</details>

### Fix BPF call offsets and an out-of-bounds read

2026-05-11 · [Patch series v10](https://kernelthread.org/t/20260506094714.419842-1-tangyazhou@zju.edu.cn)

<details>
<summary>3 commits</summary>

* `4314a44564eb` [bpf: Fix out-of-bounds read in bpf_patch_call_args()](https://github.com/torvalds/linux/commit/4314a44564eb1565349fed7a4192344c5f46fc85)
* `58a8f3e2501d` [bpf: Fix s16 truncation for large bpf-to-bpf call offsets](https://github.com/torvalds/linux/commit/58a8f3e2501dc14b8e00e883d6aaf0600a239da7)
* `344a00712ce1` [selftests/bpf: Add test for large offset bpf-to-bpf call](https://github.com/torvalds/linux/commit/344a00712ce1bce8db72b0eadc1595dede31565a)

</details>

### Reset register IDs for BPF_END

2026-03-10 · [Patch series v2](https://kernelthread.org/t/20260304083228.142016-1-tangyazhou@zju.edu.cn)

<details>
<summary>2 commits</summary>

* `a3125bc01884` [bpf: Reset register ID for BPF_END value tracking](https://github.com/torvalds/linux/commit/a3125bc01884431d30d731461634c8295b6f0529)
* `ea1989746b77` [selftests/bpf: Add test for BPF_END register ID reset](https://github.com/torvalds/linux/commit/ea1989746b77c3f63bce43af247e1de29ed6bf4a)

</details>

### Track individual bits across BPF_END

2026-02-04 · [Patch series v3](https://kernelthread.org/t/20260204111503.77871-1-ziye@zju.edu.cn)

<details>
<summary>2 commits</summary>

* `9d2119984224` [bpf: Add bitwise tracking for BPF_END](https://github.com/torvalds/linux/commit/9d21199842247ab05c675fb9b6c6ca393a5c0024)
* `56415363e02f` [selftests/bpf: Add tests for BPF_END bitwise tracking](https://github.com/torvalds/linux/commit/56415363e02f0f561ecc5bda6a4318438f888b43)

</details>

### Track value ranges for BPF_DIV and BPF_MOD

2026-01-20 · [Patch series v5](https://kernelthread.org/t/20260119085458.182221-1-tangyazhou@zju.edu.cn)

<details>
<summary>2 commits</summary>

* `44fdd581d273` [bpf: Add range tracking for BPF_DIV and BPF_MOD](https://github.com/torvalds/linux/commit/44fdd581d27366092e162b42f025d75d5a16c851)
* `c9e440bf25a7` [selftests/bpf: Add tests for BPF_DIV and BPF_MOD range tracking](https://github.com/torvalds/linux/commit/c9e440bf25a712d906c40ba3ef831f3f0ccc6a1b)

</details>

### Reject negative offsets for ALU operations

2025-10-01 · [Patch](https://kernelthread.org/t/tencent_70D024BAE70A0A309A4781694C7B764B0608@qq.com)

<details>
<summary>1 commit</summary>

* `55c0ced59fe1` [bpf: Reject negative offsets for ALU ops](https://github.com/torvalds/linux/commit/55c0ced59fe17dee34e9dfd5f7be63cbab207758)

</details>

## eBPF specifications and proofs

* [Linux eBPF semantics](https://github.com/OpenSourceVerif/linux-ebpf-semantics) — An executable model of the Linux eBPF instruction set in Rocq.
* [Linux eBPF verifier proofs](https://github.com/OpenSourceVerif/linux-ebpf-verifier-proofs) — Soundness proofs for the verifier’s algorithms.
* [Sail eBPF](https://github.com/OpenSourceVerif/sail-ebpf) — A Sail model that generates both a readable ISA specification and Rocq definitions.

See the [related publications]({{< relref "/publications" >}}) for papers, artifacts, and slides.
