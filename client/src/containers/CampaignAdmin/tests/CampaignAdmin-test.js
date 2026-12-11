/* global jest, test, describe, beforeEach, it, expect */

import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { Component as CampaignAdmin } from '../CampaignAdmin';

jest.mock('../CampaignAdminList', () => () => <div data-testid="test-campaign-admin-list" />);

let mockResponse;

function makeProps(obj = {}) {
  return {
    sectionConfig: {
      reactRoutePath: '/campaigns',
      publishEndpoint: {
        url: '/',
        method: 'get',
      },
      form: {
        EditForm: {
          schemaUrl: 'schemaEditForm'
        },
        campaignCreateForm: {
          schemaUrl: '/my/schema'
        }
      }
    },
    breadcrumbsActions: {
      setBreadcrumbs: jest.fn(),
    },
    securityId: 'secured',
    onResize: jest.fn(),
    FormBuilderLoaderComponent: ({ onSubmit }) => <div
      data-testid="test-form-builder-loader"
      onClick={() => onSubmit({}, 'action_save', () => Promise.resolve(mockResponse))}
    />,
    BreadcrumbComponent: () => <div data-testid="test-breadcrumb"/>,
    campaignActions: {
      setNewItem: () => null
    },
    match: {
      params: {
        id: null,
        view: null
      }
    },
    router: {
      params: {
        view: 'create'
      },
      navigate: () => null
    },
    ...obj
  };
}

test('CampaignAdmin navigates to the show view when there are no errors', async () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    router: {
      ...makeProps().router,
      navigate
    }
  })}
  />);
  const loader = await screen.findByTestId('test-form-builder-loader');
  // There is is an onClick handler on the mock FormBuilderLoaderComponent that acts as a proxy for onSubmit()
  // The click event is only wrapped in a setTimeout so that it's fired a tick later which allows the mockResponse to be
  // written after the click. This mean that the test reads sequentially.
  setTimeout(() => fireEvent.click(loader));
  mockResponse = {
    errors: [],
    record: {
      id: 1
    }
  };
  await screen.findByTestId('test-breadcrumb');
  expect(navigate).toBeCalledWith('/campaigns/set/1/show');
});

test('CampaignAdmin detects errors in errors property', async () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    router: {
      ...makeProps().router,
      navigate
    }
  })}
  />);
  const loader = await screen.findByTestId('test-form-builder-loader');
  setTimeout(() => fireEvent.click(loader));
  mockResponse = {
    errors: [
      { value: 'error' },
    ],
    record: {
      id: 1
    }
  };
  await screen.findByTestId('test-breadcrumb');
  expect(navigate).not.toBeCalled();
});

test('CampaignAdmin detects errors global messages property', async () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    router: {
      ...makeProps().router,
      navigate
    }
  })}
  />);
  const loader = await screen.findByTestId('test-form-builder-loader');
  setTimeout(() => fireEvent.click(loader));
  mockResponse = {
    errors: [],
    state: {
      messages: [
        { value: 'error' },
      ]
    },
    record: {
      id: 1
    }
  };
  await screen.findByTestId('test-breadcrumb');
  expect(navigate).not.toBeCalled();
});

test('CampaignAdmin detects no errors in global messages property', async () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    router: {
      ...makeProps().router,
      navigate
    }
  })}
  />);
  const loader = await screen.findByTestId('test-form-builder-loader');
  setTimeout(() => fireEvent.click(loader));
  mockResponse = {
    errors: [],
    state: {
      messages: []
    },
    record: {
      id: 1
    }
  };
  await screen.findByTestId('test-breadcrumb');
  expect(navigate).toBeCalledWith('/campaigns/set/1/show');
});

test('CampaignAdmin detects errors in field state fields messages', async () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    router: {
      ...makeProps().router,
      navigate
    }
  })}
  />);
  const loader = await screen.findByTestId('test-form-builder-loader');
  setTimeout(() => fireEvent.click(loader));
  mockResponse = {
    errors: [],
    state: {
      fields: [
        { name: 'ID' },
        { name: 'Title', message: 'bad' },
      ],
    },
    record: {
      id: 1
    }
  };
  await screen.findByTestId('test-breadcrumb');
  expect(navigate).not.toBeCalled();
});

test('CampaignAdmin detects no errors in field state fields messages', async () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    router: {
      ...makeProps().router,
      navigate
    }
  })}
  />);
  const loader = await screen.findByTestId('test-form-builder-loader');
  setTimeout(() => fireEvent.click(loader));
  mockResponse = {
    errors: [],
    state: {
      fields: [
        { name: 'ID' },
        { name: 'Title' },
      ],
    },
    record: {
      id: 1
    }
  };
  await screen.findByTestId('test-breadcrumb');
  expect(navigate).toBeCalledWith('/campaigns/set/1/show');
});

test('CampaignAdmin renders index view when no view param specified', () => {
  render(<CampaignAdmin {...makeProps({
    router: {
      params: {
        view: null
      },
      navigate: jest.fn()
    }
  })}
  />);
  expect(screen.getByTestId('test-breadcrumb')).not.toBeNull();
});

test('CampaignAdmin renders detail edit view when view is edit', () => {
  render(<CampaignAdmin {...makeProps({
    sectionConfig: {
      ...makeProps().sectionConfig,
      reactRoutePath: '/campaigns',
      form: {
        ...makeProps().sectionConfig.form,
        campaignEditForm: {
          schemaUrl: '/campaigns/schema/edit'
        }
      }
    },
    router: {
      params: {
        id: '1',
        view: 'edit'
      },
      navigate: jest.fn()
    }
  })}
  />);
  expect(screen.getByTestId('test-form-builder-loader')).not.toBeNull();
});

test('CampaignAdmin renders create view when view is create', () => {
  render(<CampaignAdmin {...makeProps({
    router: {
      params: {
        view: 'create'
      },
      navigate: jest.fn()
    }
  })}
  />);
  expect(screen.getByTestId('test-form-builder-loader')).not.toBeNull();
});

test('CampaignAdmin renders create form when id is 0 in edit view', () => {
  render(<CampaignAdmin {...makeProps({
    router: {
      params: {
        id: '0',
        view: 'edit'
      },
      navigate: jest.fn()
    }
  })}
  />);
  expect(screen.getByTestId('test-form-builder-loader')).not.toBeNull();
});

test('CampaignAdmin calls setBreadcrumbs on mount', () => {
  const setBreadcrumbs = jest.fn();
  render(<CampaignAdmin {...makeProps({
    breadcrumbsActions: {
      setBreadcrumbs
    },
    breadcrumbs: [],
    router: {
      params: {
        view: 'index'
      },
      navigate: jest.fn()
    }
  })}
  />);
  expect(setBreadcrumbs).toHaveBeenCalled();
});

test('CampaignAdmin does not set breadcrumbs for the show view', () => {
  const setBreadcrumbs = jest.fn();
  render(<CampaignAdmin {...makeProps({
    breadcrumbsActions: {
      setBreadcrumbs
    },
    router: {
      params: {
        view: 'show',
        id: '1'
      },
      navigate: jest.fn()
    }
  })}
  />);
  expect(screen.getByTestId('test-campaign-admin-list')).not.toBeNull();
  expect(setBreadcrumbs).not.toHaveBeenCalled();
});

test('CampaignAdmin sets breadcrumbs for the edit view', () => {
  const setBreadcrumbs = jest.fn();
  const { sectionConfig } = makeProps();
  render(<CampaignAdmin {...makeProps({
    breadcrumbsActions: {
      setBreadcrumbs
    },
    sectionConfig: {
      ...sectionConfig,
      form: {
        ...sectionConfig.form,
        campaignEditForm: {
          schemaUrl: 'schemaCampaignEditForm'
        }
      }
    },
    title: 'My campaign',
    router: {
      params: {
        view: 'edit',
        id: '1'
      },
      navigate: jest.fn()
    }
  })}
  />);
  expect(setBreadcrumbs).toHaveBeenLastCalledWith([
    { text: 'Campaigns', href: '/campaigns' },
    { text: 'My campaign', href: '/campaigns/set/1/edit' },
  ]);
});

test('CampaignAdmin handles back button click with breadcrumbs', () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    breadcrumbs: [
      { text: 'Home', href: '/' },
      { text: 'Campaigns', href: '/campaigns' }
    ],
    router: {
      params: {
        view: 'index',
        id: '1'
      },
      navigate
    }
  })}
  />);
  expect(navigate).not.toHaveBeenCalled();
});

test('CampaignAdmin detects errors in field message type', async () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    router: {
      ...makeProps().router,
      navigate
    }
  })}
  />);
  const loader = await screen.findByTestId('test-form-builder-loader');
  setTimeout(() => fireEvent.click(loader));
  mockResponse = {
    errors: [],
    state: {
      fields: [
        { name: 'Title', message: { type: 'error', value: 'Required' } },
      ],
    },
    record: {
      id: 1
    }
  };
  await screen.findByTestId('test-breadcrumb');
  expect(navigate).not.toBeCalled();
});

test('CampaignAdmin detects good field message type does not error', async () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    router: {
      ...makeProps().router,
      navigate
    }
  })}
  />);
  const loader = await screen.findByTestId('test-form-builder-loader');
  setTimeout(() => fireEvent.click(loader));
  mockResponse = {
    errors: [],
    state: {
      messages: [
        { type: 'good', value: 'Success' },
      ],
      fields: [
        { name: 'Title', message: { type: 'good', value: 'Valid' } },
      ]
    },
    record: {
      id: 1
    }
  };
  await screen.findByTestId('test-breadcrumb');
  expect(navigate).toBeCalledWith('/campaigns/set/1/show');
});

test('CampaignAdmin handles no response.state gracefully', async () => {
  const navigate = jest.fn();
  render(<CampaignAdmin {...makeProps({
    router: {
      ...makeProps().router,
      navigate
    }
  })}
  />);
  const loader = await screen.findByTestId('test-form-builder-loader');
  setTimeout(() => fireEvent.click(loader));
  mockResponse = {
    errors: [],
    record: {
      id: 1
    }
  };
  await screen.findByTestId('test-breadcrumb');
  expect(navigate).toBeCalledWith('/campaigns/set/1/show');
});

describe('CampaignAdmin renders the toolbar actions', () => {
  const cases = [
    {
      name: 'next to the search toggle in the index view',
      params: { view: null },
      expectedProps: { view: 'index' },
    },
    {
      name: 'in the create view',
      params: { view: 'create' },
      expectedProps: { view: 'create' },
    },
    {
      name: 'in the create view when the id is 0 in the edit view',
      params: { id: '0', view: 'edit' },
      expectedProps: { view: 'create' },
    },
    {
      name: 'in the edit view',
      params: { id: '5', view: 'edit' },
      expectedProps: { view: 'edit', campaignId: 5 },
    },
  ];
  cases.forEach(({ name, params, expectedProps }) => {
    test(name, () => {
      const ToolbarActionsComponent = jest.fn(() => <div data-testid="test-toolbar-actions"/>);
      render(<CampaignAdmin {...makeProps({
        sectionConfig: {
          ...makeProps().sectionConfig,
          form: {
            ...makeProps().sectionConfig.form,
            campaignEditForm: {
              schemaUrl: '/campaigns/schema/edit'
            }
          }
        },
        router: {
          params,
          navigate: jest.fn()
        },
        ToolbarActionsComponent,
      })}
      />);
      expect(ToolbarActionsComponent).toHaveBeenLastCalledWith(expectedProps, expect.anything());
      const toolbarExtra = document.querySelector('.campaign--toolbar__extra');
      expect(toolbarExtra.contains(screen.getByTestId('test-toolbar-actions'))).toBe(true);
    });
  });
});
