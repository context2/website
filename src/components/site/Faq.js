import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { Plus } from './icons';
import styles from './Faq.module.css';

// Questions and answers as an accordion; each answer is in the page's HTML, so it can be found and read without script.
export default function Faq({ items }) {
  return (
    <Accordion.Root type="multiple" className={styles.root}>
      {items.map(([q, a]) => (
        <Accordion.Item key={q} value={q} className={styles.item}>
          <Accordion.Header className={styles.header}>
            <Accordion.Trigger className={styles.trigger}>
              <span>{q}</span><Plus size={16} className={styles.plus} />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className={styles.content} forceMount>
            <div className={styles.answer}><p>{a}</p></div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
