export type DemoView =
    | 'home'
    | 'ip-law'
    | 'pi-law'
    | 'administrative'
    | 'figure'
    | 'patent'
    | 'medical-contradiction'
    | 'reconciliate-bills'
    | 'clio-intake'
    | 'meeting-clio'
    | 'pre-meeting-summary';

export interface DemoProps {
    navigate: (view: DemoView) => void;
}

export interface UIButton {
    label: string;
    variant: 'primary' | 'outline' | 'danger';
    action: 'reset' | 'continue';
}

export type UIComponent =
    | { type: 'html' | 'text'; content: string }
    | { type: 'google_sheet' | 'google_doc'; url: string; title: string; editable: boolean }
    | { type: 'button_group'; buttons: UIButton[] };

export interface DynamicUI {
    response: {
        response_type: 'dynamic_ui';
        components: UIComponent[];
    };
}
