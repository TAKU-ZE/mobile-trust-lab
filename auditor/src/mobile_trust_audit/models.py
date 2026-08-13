from __future__ import annotations

from dataclasses import asdict, dataclass


@dataclass(frozen=True, slots=True)
class Finding:
    rule_id: str
    title: str
    severity: str
    evidence: str
    remediation: str
    file: str

    def to_dict(self) -> dict[str, str]:
        return asdict(self)

