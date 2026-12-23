/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable camelcase */
import { ElementsTable, AtomInfo } from 'ketcher-react';
import React, { useState } from 'react';
import { Root, createRoot } from 'react-dom/client';
import { Elements, Element } from 'ketcher-core';
import '../editor-styles.scss';

const PeriodicTableComponent = (props: { onAtomSelected?: (label: string) => void }) => {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [currentElement, setCurrentElement] = useState<Element>(() => {
    const element = Elements.get(2);
    if (!element) throw new Error('Periodic table element 2 is unavailable');
    return element;
  });
  const [isInfo, setIsInfo] = useState(false);

  const selected = (label: string): boolean => {
    return selectedLabel === label;
  };

  const currentEvents = (element: Element) => {
    return {
      onMouseEnter: () => {
        setCurrentElement(element);
        setIsInfo(true);
      },
      onMouseLeave: () => {
        setIsInfo(false);
      },
    };
  };

  const onAtomSelect = (label: string) => {
    setSelectedLabel(label);

    props.onAtomSelected?.(label);
  };

  return (
    <div className="acd-periodic-table-wrapper">
      <AtomInfo el={currentElement} isInfo={isInfo} />

      <ElementsTable
        value={selectedLabel}
        currentEvents={currentEvents}
        selected={selected}
        onAtomSelect={(label: string) => onAtomSelect(label)}
        onDoubleClick={() => {}}
      />
    </div>
  );
};

class PeriodicTableWebComponent extends HTMLElement {
  private root?: Root;

  private readonly props = {
    onAtomSelected: (label: string) =>
      this.dispatchEvent(new CustomEvent('atom-selected', { detail: { label } })),
  };

  public connectedCallback(): void {
    __webpack_public_path__ = window.KETCHER_STATIC_RESOURCES_URL ?? '';

    this.root = createRoot(this);
    this.root.render(<PeriodicTableComponent {...this.props} />);
  }

  public disconnectedCallback(): void {
    this.root?.unmount();
    this.root = undefined;
  }
}

export function registerPeriodicTable(): void {
  customElements.define('acd-ketcher-periodic-table', PeriodicTableWebComponent);
}
