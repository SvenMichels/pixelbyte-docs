import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

@Component({
    selector: 'pb-card',
    templateUrl: './pb-card.html',
    styleUrls: [ './pb-card.scss' ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'pb-card-wrapper',
    },
})
export class PbCardComponent {
    readonly title = input<string | undefined>();
    readonly text = input<string | undefined>();
    readonly variant = input<'mini' | 'default' | undefined>();

    private readonly _localText = signal<string | undefined>(undefined);
    readonly content = computed(() => this.text() ?? this._localText());

    readonly titleId = computed(() => this.title() ? `pb-card-title-${Math.abs(hashCode(this.title() ?? ''))}` : undefined);

    setLocalText(value: string) {
        this._localText.set(value);
    }
}

function hashCode(s: string) {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
        h = (h << 5) - h + s.charCodeAt(i);
        h |= 0;
    }
    return h;
}
