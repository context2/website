import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { PiPlus } from 'react-icons/pi';
import styles from './Faq.module.css';

// Questions and answers as an accordion; each answer is in the page's HTML, so it can be found and read without script.
export default function Faq({ items }) {
  return (
    <Accordion.Root type="multiple" className={styles.root}>
      {items.map(([q, a]) => (
        <Accordion.Item key={q} value={q} className={styles.item}>
          <Accordion.Header className={styles.header}>
            <Accordion.Trigger className={styles.trigger}>
              <span>{q}</span><PiPlus size={16} className={styles.plus} aria-hidden="true" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className={styles.content} forceMount>
            <div className={styles.answer}>{a}</div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
