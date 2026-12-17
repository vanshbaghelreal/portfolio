"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  statusLabels,
  type Architecture,
  type ArchitectureNode,
  type ArchStatus,
} from "@/content/projects";
import { cn, padNumber } from "@/lib/utils";

type ArchitectureDiagramProps = {
  architecture: Architecture;
  projectTitle: string;
};

const STATUS_ORDER: ArchStatus[] = [
  "implemented",
  "experimental",
  "research",
  "planned",
];

export function ArchitectureDiagram({
  architecture,
  projectTitle,
}: ArchitectureDiagramProps) {
  const nodes = architecture.layers.flatMap((layer) => layer.nodes);
  const [selectedId, setSelectedId] = useState(nodes[0]?.id ?? "");
  const selected: ArchitectureNode =
    nodes.find((node) => node.id === selectedId) ?? nodes[0];
  const selectedIndex = nodes.findIndex((node) => node.id === selected.id);
  const usedStatuses = STATUS_ORDER.filter((status) =>
    nodes.some((node) => node.status === status),
  );

  if (!selected) return null;

  return (
    <div className="arch">
      <div className="arch__head">
        <div>
          <p className="mono arch__kicker">
            ARCHITECTURE / {projectTitle.toUpperCase()}
          </p>
          <h3 className="arch__title">{architecture.title}</h3>
        </div>
        <p className="arch__intro">{architecture.intro}</p>
      </div>

      <div className="arch__legend mono" aria-label="Node status legend">
        {usedStatuses.map((status) => (
          <span key={status} className="arch__legend-item">
            <i className={cn("status-dot", `status-dot--${status}`)} />
            {statusLabels[status]}
          </span>
        ))}
      </div>

      <div className="arch__body">
        <div className="arch__flow">
          {architecture.layers.map((layer, layerIndex) => (
            <div className="arch-layer" key={layer.label}>
              <div className="arch-layer__head">
                <span className="mono arch-layer__index">
                  {padNumber(layerIndex + 1)}
                </span>
                <span className="arch-layer__label">{layer.label}</span>
                {layer.hint && (
                  <span className="mono arch-layer__hint">{layer.hint}</span>
                )}
              </div>
              <div
                className="arch-layer__nodes"
                role="group"
                aria-label={`${layer.label} layer`}
              >
                {layer.nodes.map((node) => {
                  const active = node.id === selected.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={cn(
                        "arch-node",
                        `arch-node--${node.status}`,
                        active && "is-active",
                      )}
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={active}
                      data-cursor="default"
                    >
                      <span
                        className={cn("status-dot", `status-dot--${node.status}`)}
                        aria-hidden="true"
                      />
                      <span className="arch-node__copy">
                        <span className="arch-node__label">{node.label}</span>
                        {node.tag && (
                          <span className="arch-node__tag mono">{node.tag}</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
              {layerIndex < architecture.layers.length - 1 && (
                <div className="arch-layer__connector" aria-hidden="true">
                  <span />
                </div>
              )}
            </div>
          ))}
        </div>

        <aside className="arch__detail" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="arch__detail-top">
                <span
                  className={cn(
                    "status-pill mono",
                    `status-pill--${selected.status}`,
                  )}
                >
                  <i
                    className={cn("status-dot", `status-dot--${selected.status}`)}
                    aria-hidden="true"
                  />
                  {statusLabels[selected.status]}
                </span>
                <span className="mono arch__detail-index">
                  NODE {padNumber(selectedIndex + 1)} / {padNumber(nodes.length)}
                </span>
              </div>
              <h4 className="arch__detail-title">{selected.label}</h4>
              {selected.tag && (
                <p className="mono arch__detail-tag">{selected.tag}</p>
              )}
              <p className="arch__detail-desc">{selected.description}</p>
              <p className="mono arch__detail-foot">
                Select any node in the model to inspect its role.
              </p>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>

      <p className="arch__note mono">{architecture.note}</p>
    </div>
  );
}
