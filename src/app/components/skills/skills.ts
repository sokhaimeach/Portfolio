import { Component, HostListener, signal } from '@angular/core';
import { Reveal } from '../../directives/reveal';
import { SectionHeader } from '../section-header/section-header';
import { SKILLS } from '../../data';

@Component({
  selector: 'app-skills',
  imports: [Reveal, SectionHeader],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  protected readonly skills = SKILLS;
  protected readonly activeSkillKey = signal<string | null>(null);
  protected readonly dismissedByEscape = signal(false);

  protected toggleSkill(key: string, event: Event): void {
    event.stopPropagation();
    this.dismissedByEscape.set(false);
    this.activeSkillKey.update((current) => (current === key ? null : key));
  }

  protected clearEscapeDismiss(): void {
    if (this.dismissedByEscape()) {
      this.dismissedByEscape.set(false);
    }
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    if (this.activeSkillKey() === null) return;
    const target = event.target as HTMLElement | null;
    if (!target?.closest('[data-skill-item]')) {
      this.activeSkillKey.set(null);
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.activeSkillKey.set(null);
    this.dismissedByEscape.set(true);
  }
}
