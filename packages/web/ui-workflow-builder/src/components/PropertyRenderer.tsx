import React, { useId, useState } from 'react';
import { Icon } from '@iconify/react';
import type {
  CountryAgeRule,
  DocumentUploadItem,
  StepProperty,
  StepPropertyOptionGroup,
  TextListItem,
} from '../types.js';
import { resolveDocumentIds } from '../api/codecs.js';

// ----------------------------------------------------------------------

interface PropertyRendererProps {
  property: StepProperty;
  onChange: (propId: string, value: unknown) => void;
  allProperties: StepProperty[];
  groupProperties?: StepProperty[];
}

// ----------------------------------------------------------------------

export function PropertyRenderer({
  property,
  onChange,
  allProperties,
  groupProperties,
}: PropertyRendererProps): React.ReactElement | null {
  // Ties each visible label to its control for assistive technology.
  const fieldId = useId();

  // Conditional visibility
  if (property.requirement) {
    const reqId =
      typeof property.requirement === 'string' ? property.requirement : property.requirement.id;
    const pool = groupProperties ?? allProperties;
    const reqProp = pool.find((p) => p.id === reqId);
    if (reqProp) {
      if (typeof property.requirement === 'string') {
        if (!reqProp.value) return null;
      } else if ('equals' in property.requirement) {
        if (reqProp.value !== property.requirement.equals) return null;
      } else if (reqProp.value === property.requirement.notEquals) {
        return null;
      }
    }
  }

  if (property.type === 'hidden') return null;

  switch (property.type) {
    case 'boolean':
      return (
        <div>
          <label className="deepidv--toggle-row">
            <span className="deepidv--toggle-label">{property.label}</span>
            <span className="deepidv--switch">
              <input
                type="checkbox"
                checked={!!property.value}
                onChange={(e) => {
                  onChange(property.id, e.target.checked);
                }}
              />
              <span className="deepidv--switch-track" />
            </span>
          </label>
          {property.sublabel && <p className="deepidv--toggle-sublabel">{property.sublabel}</p>}
        </div>
      );

    case 'slider':
      return (
        <div className="deepidv--slider-wrapper">
          <div className="deepidv--slider-header">
            {property.label && <span className="deepidv--slider-label">{property.label}</span>}
            {!property.marks && (
              <span className="deepidv--slider-value">
                {String(property.value)}
                {property.unit === '%' ? '%' : ''}
              </span>
            )}
          </div>
          <input
            type="range"
            aria-label={property.label}
            className="deepidv--slider"
            value={Number(property.value)}
            onChange={(e) => {
              onChange(property.id, Number(e.target.value));
            }}
            min={property.min ?? 0}
            max={property.max ?? 100}
            step={property.step ?? 1}
          />
          {property.marks && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                color: 'var(--deepidv-color-text-secondary)',
              }}
            >
              {property.marks
                .filter(
                  (m) =>
                    m.value === (property.min ?? 0) ||
                    m.value === (property.max ?? 100) ||
                    m.value === Number(property.value),
                )
                .map((m) => (
                  <span key={m.value}>{m.label}</span>
                ))}
            </div>
          )}
        </div>
      );

    case 'range': {
      const rangeValue = Array.isArray(property.value)
        ? (property.value as [number, number])
        : ([property.min ?? 0, property.max ?? 100] as [number, number]);

      const lowColor = property.lowerColor ?? '#EF4444';
      const midColor = property.middleColor ?? '#22C55E';
      const highColor = property.upperColor ?? '#EF4444';

      return (
        <div className="deepidv--slider-wrapper">
          {property.label && <span className="deepidv--slider-label">{property.label}</span>}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              type="number"
              className="deepidv--input"
              style={{ width: 60, textAlign: 'center' }}
              value={rangeValue[0]}
              onChange={(e) => {
                onChange(property.id, [Number(e.target.value), rangeValue[1]]);
              }}
              min={property.min ?? 0}
              max={rangeValue[1]}
            />
            <span style={{ color: 'var(--deepidv-color-text-secondary)' }}>to</span>
            <input
              type="number"
              className="deepidv--input"
              style={{ width: 60, textAlign: 'center' }}
              value={rangeValue[1]}
              onChange={(e) => {
                onChange(property.id, [rangeValue[0], Number(e.target.value)]);
              }}
              min={rangeValue[0]}
              max={property.max ?? 100}
            />
          </div>
          <div className="deepidv--range-zones">
            <div className="deepidv--range-zone" style={{ backgroundColor: `${lowColor}15` }}>
              <span className="deepidv--range-zone-label" style={{ color: lowColor }}>
                &bull; {property.lowerLabel ?? 'Too low'}
              </span>
              <span className="deepidv--range-zone-value">&lt; {rangeValue[0]}</span>
            </div>
            <div className="deepidv--range-zone" style={{ backgroundColor: `${midColor}15` }}>
              <span className="deepidv--range-zone-label" style={{ color: midColor }}>
                &bull; {property.middleLabel ?? 'Valid'}
              </span>
              <span className="deepidv--range-zone-value">
                {rangeValue[0]} - {rangeValue[1]}
              </span>
            </div>
            <div className="deepidv--range-zone" style={{ backgroundColor: `${highColor}15` }}>
              <span className="deepidv--range-zone-label" style={{ color: highColor }}>
                &bull; {property.upperLabel ?? 'Too high'}
              </span>
              <span className="deepidv--range-zone-value">&gt; {rangeValue[1]}</span>
            </div>
          </div>
        </div>
      );
    }

    case 'select':
      return (
        <div className="deepidv--select-wrapper">
          <label className="deepidv--select-label" htmlFor={fieldId}>
            {property.label}
          </label>
          <select
            id={fieldId}
            className="deepidv--select"
            value={
              typeof property.value === 'string' || typeof property.value === 'number'
                ? String(property.value)
                : ''
            }
            onChange={(e) => {
              onChange(property.id, e.target.value);
            }}
          >
            {(property.options ?? []).map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      );

    case 'text':
      return (
        <div className="deepidv--input-wrapper">
          <label className="deepidv--input-label" htmlFor={fieldId}>
            {property.label}
          </label>
          <textarea
            id={fieldId}
            className="deepidv--input"
            value={typeof property.value === 'string' ? property.value : ''}
            onChange={(e) => {
              onChange(property.id, e.target.value);
            }}
            maxLength={property.maxLength}
            rows={3}
          />
          {property.sublabel && <p className="deepidv--toggle-sublabel">{property.sublabel}</p>}
        </div>
      );

    case 'text-list': {
      const items = (property.value ?? []) as TextListItem[];
      return (
        <div>
          <div className="deepidv--text-list-label">{property.label}</div>
          {items.map((item, idx) => (
            <div key={idx} className="deepidv--text-list-item">
              <input
                className="deepidv--input"
                value={item.text}
                onChange={(e) => {
                  const newList = [...items];
                  newList[idx] = { ...newList[idx], text: e.target.value };
                  onChange(property.id, newList);
                }}
              />
              <button
                type="button"
                className="deepidv--icon-btn"
                disabled={items.length <= 1}
                onClick={() => {
                  onChange(
                    property.id,
                    items.filter((_, i) => i !== idx),
                  );
                }}
              >
                <Icon icon="mingcute:close-line" width={16} />
              </button>
            </div>
          ))}
          <button
            type="button"
            className="deepidv--add-btn"
            onClick={() => {
              onChange(property.id, [...items, { text: '' }]);
            }}
          >
            <Icon icon="mingcute:add-line" width={16} /> Add
          </button>
        </div>
      );
    }

    case 'number':
      return (
        <div className="deepidv--input-wrapper">
          <label className="deepidv--input-label" htmlFor={fieldId}>
            {property.label}
          </label>
          <input
            id={fieldId}
            type="number"
            className="deepidv--input"
            value={typeof property.value === 'number' ? property.value : 0}
            min={property.min}
            max={property.max}
            step={property.step ?? 1}
            onChange={(e) => {
              onChange(property.id, e.target.value === '' ? 0 : Number(e.target.value));
            }}
          />
          {property.sublabel && <p className="deepidv--toggle-sublabel">{property.sublabel}</p>}
        </div>
      );

    case 'multi-toggle':
      return <MultiToggle property={property} onChange={onChange} />;

    case 'doc-upload':
      return <DocumentList property={property} onChange={onChange} />;

    case 'country-age-rules':
      return <CountryAgeRules property={property} onChange={onChange} />;

    default:
      return null;
  }
}

// ----------------------------------------------------------------------
// Multi-toggle: a checklist that produces a `{ [option]: boolean }` map
// ----------------------------------------------------------------------

interface EditorProps {
  property: StepProperty;
  onChange: (propId: string, value: unknown) => void;
}

/** Lists longer than this get a search box. */
const SEARCH_THRESHOLD = 12;

function MultiToggle({ property, onChange }: EditorProps): React.ReactElement {
  const [search, setSearch] = useState('');
  const groups: StepPropertyOptionGroup[] =
    property.optionGroups ?? (property.options ? [{ label: '', options: property.options }] : []);
  const flags =
    typeof property.value === 'object' && property.value !== null
      ? (property.value as Record<string, boolean>)
      : {};

  const allValues = groups.flatMap((group) => group.options.map((option) => option.value));
  const enabledCount = allValues.filter((value) => flags[value] === true).length;
  const query = search.trim().toLowerCase();
  const visibleGroups = groups
    .map((group) => ({
      ...group,
      options: query
        ? group.options.filter((option) => option.label.toLowerCase().includes(query))
        : group.options,
    }))
    .filter((group) => group.options.length > 0);

  const setAll = (values: string[], enabled: boolean): void => {
    const next = { ...flags };
    for (const value of values) next[value] = enabled;
    onChange(property.id, next);
  };

  return (
    <div className="deepidv--multi-toggle">
      <div className="deepidv--multi-toggle-header">
        <span className="deepidv--text-list-label">{property.label}</span>
        <span className="deepidv--multi-toggle-count">
          {enabledCount} of {allValues.length}
        </span>
      </div>
      {property.sublabel && <p className="deepidv--toggle-sublabel">{property.sublabel}</p>}
      <div className="deepidv--multi-toggle-actions">
        {allValues.length > SEARCH_THRESHOLD && (
          <input
            className="deepidv--input"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
          />
        )}
        <button
          type="button"
          className="deepidv--link-btn"
          onClick={() => {
            setAll(allValues, true);
          }}
        >
          Select all
        </button>
        <button
          type="button"
          className="deepidv--link-btn"
          onClick={() => {
            setAll(allValues, false);
          }}
        >
          Clear
        </button>
      </div>
      <div className="deepidv--multi-toggle-list">
        {visibleGroups.map((group) => (
          <div key={group.label} className="deepidv--multi-toggle-group">
            {group.label && groups.length > 1 && (
              <div className="deepidv--multi-toggle-group-label">{group.label}</div>
            )}
            {group.options.map((option) => (
              <label key={option.value} className="deepidv--check-row">
                <input
                  type="checkbox"
                  checked={flags[option.value] === true}
                  onChange={(e) => {
                    onChange(property.id, { ...flags, [option.value]: e.target.checked });
                  }}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        ))}
        {visibleGroups.length === 0 && <p className="deepidv--palette-empty">No matches</p>}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// Document list: the documents a Document Upload step collects
// ----------------------------------------------------------------------

function DocumentList({ property, onChange }: EditorProps): React.ReactElement {
  const docs = Array.isArray(property.value) ? (property.value as DocumentUploadItem[]) : [];
  const resolvedIds = resolveDocumentIds(docs);

  const update = (index: number, patch: Partial<DocumentUploadItem>): void => {
    onChange(
      property.id,
      docs.map((doc, i) => (i === index ? { ...doc, ...patch } : doc)),
    );
  };

  return (
    <div>
      <div className="deepidv--text-list-label">{property.label}</div>
      {docs.map((doc, idx) => {
        const extractions = doc.extractions ?? [];
        return (
          <div key={idx} className="deepidv--doc-card">
            <div className="deepidv--text-list-item">
              <input
                className="deepidv--input"
                value={doc.text}
                placeholder="Document description"
                aria-label="Document description"
                onChange={(e) => {
                  update(idx, { text: e.target.value });
                }}
              />
              <button
                type="button"
                className="deepidv--icon-btn"
                aria-label="Remove document"
                disabled={docs.length <= 1}
                onClick={() => {
                  onChange(
                    property.id,
                    docs.filter((_, i) => i !== idx),
                  );
                }}
              >
                <Icon icon="mingcute:close-line" width={16} />
              </button>
            </div>
            <div className="deepidv--doc-card-row">
              <input
                className="deepidv--input"
                value={doc.id ?? ''}
                placeholder={`ID: ${resolvedIds[idx] ?? ''}`}
                aria-label="Document id"
                onChange={(e) => {
                  update(idx, { id: e.target.value });
                }}
              />
              <label className="deepidv--check-row">
                <input
                  type="checkbox"
                  checked={doc.optional === true}
                  onChange={(e) => {
                    update(idx, { optional: e.target.checked });
                  }}
                />
                <span>Optional</span>
              </label>
            </div>
            {extractions.map((extraction, extractionIdx) => (
              <div key={extractionIdx} className="deepidv--doc-card-row">
                <input
                  className="deepidv--input"
                  value={extraction.prompt}
                  placeholder="What to extract"
                  aria-label="Extraction prompt"
                  onChange={(e) => {
                    update(idx, {
                      extractions: extractions.map((item, i) =>
                        i === extractionIdx ? { ...item, prompt: e.target.value } : item,
                      ),
                    });
                  }}
                />
                <input
                  className="deepidv--input"
                  value={extraction.parameter}
                  placeholder="parameter_name"
                  aria-label="Extraction parameter"
                  onChange={(e) => {
                    update(idx, {
                      extractions: extractions.map((item, i) =>
                        i === extractionIdx ? { ...item, parameter: e.target.value } : item,
                      ),
                    });
                  }}
                />
                <button
                  type="button"
                  className="deepidv--icon-btn"
                  aria-label="Remove extraction"
                  onClick={() => {
                    update(idx, {
                      extractions: extractions.filter((_, i) => i !== extractionIdx),
                    });
                  }}
                >
                  <Icon icon="mingcute:close-line" width={16} />
                </button>
              </div>
            ))}
            <button
              type="button"
              className="deepidv--link-btn"
              onClick={() => {
                update(idx, { extractions: [...extractions, { prompt: '', parameter: '' }] });
              }}
            >
              + Extract a value
            </button>
          </div>
        );
      })}
      <button
        type="button"
        className="deepidv--add-btn"
        onClick={() => {
          onChange(property.id, [...docs, { text: '' }]);
        }}
      >
        <Icon icon="mingcute:add-line" width={16} /> Add document
      </button>
    </div>
  );
}

// ----------------------------------------------------------------------
// Country age rules: legal minimum ages per country and category
// ----------------------------------------------------------------------

function CountryAgeRules({ property, onChange }: EditorProps): React.ReactElement {
  const rules = Array.isArray(property.value) ? (property.value as CountryAgeRule[]) : [];
  const countries = property.ageCountries ?? [];
  const categories = property.ageCategories ?? [];

  const [categoryIds, setCategoryIds] = useState<string[]>(() => [
    ...new Set(rules.flatMap((rule) => rule.categories.map((category) => category.id))),
  ]);
  const selectedCountries = rules.map((rule) => rule.country);

  // Rebuilds every rule from the country data, leaving out categories that are
  // prohibited in a country (their minimum age is null).
  const emit = (countryNames: string[], selectedCategoryIds: string[]): void => {
    onChange(
      property.id,
      countryNames.map((country): CountryAgeRule => {
        const ages = countries.find((entry) => entry.country === country)?.ages ?? {};
        return {
          country,
          categories: categories.flatMap((category) => {
            const minimumAge = ages[category.id];
            return selectedCategoryIds.includes(category.id) && typeof minimumAge === 'number'
              ? [{ id: category.id, label: category.label, minimumAge }]
              : [];
          }),
        };
      }),
    );
  };

  const overallMinimum = Math.max(
    ...rules.flatMap((rule) => rule.categories.map((category) => category.minimumAge)),
  );

  return (
    <div className="deepidv--age-rules">
      <div className="deepidv--text-list-label">{property.label}</div>
      <div className="deepidv--multi-toggle-group">
        {categories.map((category) => (
          <label key={category.id} className="deepidv--check-row">
            <input
              type="checkbox"
              checked={categoryIds.includes(category.id)}
              onChange={(e) => {
                const next = e.target.checked
                  ? [...categoryIds, category.id]
                  : categoryIds.filter((id) => id !== category.id);
                setCategoryIds(next);
                emit(selectedCountries, next);
              }}
            />
            <span>{category.label}</span>
          </label>
        ))}
      </div>
      <select
        className="deepidv--select"
        aria-label="Add a country"
        value=""
        onChange={(e) => {
          if (e.target.value) emit([...selectedCountries, e.target.value], categoryIds);
        }}
      >
        <option value="" disabled>
          Add a country...
        </option>
        {countries
          .filter((entry) => !selectedCountries.includes(entry.country))
          .map((entry) => (
            <option key={entry.country} value={entry.country}>
              {entry.country}
            </option>
          ))}
      </select>
      {rules.map((rule) => (
        <div key={rule.country} className="deepidv--age-rule">
          <div className="deepidv--age-rule-text">
            <span className="deepidv--age-rule-country">{rule.country}</span>
            <span className="deepidv--age-rule-ages">
              {rule.categories.length > 0
                ? rule.categories
                    .map((category) => `${category.label}: ${String(category.minimumAge)}+`)
                    .join(' · ')
                : 'No applicable category'}
            </span>
          </div>
          <button
            type="button"
            className="deepidv--icon-btn"
            aria-label={`Remove ${rule.country}`}
            onClick={() => {
              emit(
                selectedCountries.filter((country) => country !== rule.country),
                categoryIds,
              );
            }}
          >
            <Icon icon="mingcute:close-line" width={16} />
          </button>
        </div>
      ))}
      <p className="deepidv--toggle-sublabel">
        {Number.isFinite(overallMinimum)
          ? `Enforced minimum age: ${String(overallMinimum)}`
          : 'Enforced minimum age: 18 until a country and category are selected.'}
      </p>
    </div>
  );
}
